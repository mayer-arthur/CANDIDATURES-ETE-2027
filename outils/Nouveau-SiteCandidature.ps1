[CmdletBinding(DefaultParameterSetName = 'Liste')]
param(
    [Parameter(Mandatory, ParameterSetName = 'Creation')]
    [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*$')]
    [string]$Entreprise,

    [Parameter(ParameterSetName = 'Creation')]
    [string]$DestinationRoot,

    [Parameter(ParameterSetName = 'Liste')]
    [switch]$Liste
)

$ErrorActionPreference = 'Stop'
$racine = Split-Path -Parent $PSScriptRoot
$registre = Get-Content -LiteralPath (Join-Path $racine 'entreprises.json') -Raw -Encoding UTF8 |
    ConvertFrom-Json

if ($PSCmdlet.ParameterSetName -eq 'Liste') {
    $registre | Select-Object slug, entreprise, @{Name = 'lieu'; Expression = { $_.fr.lieu }}
    return
}

$correspondances = @($registre | Where-Object { $_.slug -eq $Entreprise })
if ($correspondances.Count -ne 1) {
    throw "Le profil '$Entreprise' doit correspondre exactement une fois au registre. Consultez -Liste."
}
$profil = $correspondances[0]
$nom = [string]$profil.dossier
if ($nom -notmatch '\A[A-Za-z0-9][A-Za-z0-9 _.-]{0,79}\z' -or
    $nom -match '[ .]\z|\A(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|\z)') {
    throw "Nom de dossier invalide dans le registre pour '$Entreprise'."
}

$source = Get-Item -LiteralPath (Join-Path $racine 'dist')
if (-not $source.PSIsContainer -or $source.LinkType -in @('Junction', 'SymbolicLink')) {
    throw "Le gabarit doit se trouver dans le dossier dist du projet."
}
$fichiersRequis = @(
    'index.html', 'lettre.html', 'styles.css', 'langue.js', 'entreprise.js',
    'candidature.js', 'profil.js', 'lettre.js',
    'assets/Arthur-Mayer-CV-FR.pdf', 'assets/Arthur-Mayer-CV.pdf'
)
foreach ($fichier in $fichiersRequis) {
    if (-not (Test-Path -LiteralPath (Join-Path $source.FullName $fichier) -PathType Leaf)) {
        throw "Le gabarit est incomplet. Fichier manquant : $fichier."
    }
}
$lien = Get-ChildItem -LiteralPath $source.FullName -Recurse -Force |
    Where-Object { $_.LinkType -in @('Junction', 'SymbolicLink') } |
    Select-Object -First 1
if ($lien) {
    throw "Les liens symboliques et les jonctions ne sont pas pris en charge dans dist."
}

if (-not $DestinationRoot) {
    $DestinationRoot = Join-Path $racine 'COMPANY WEBSITES'
}
$destination = Get-Item -LiteralPath $DestinationRoot
if (-not $destination.PSIsContainer -or $destination.LinkType -in @('Junction', 'SymbolicLink')) {
    throw "Le chemin de destination doit correspondre au dossier existant des candidatures."
}

$parent = (Resolve-Path -LiteralPath $destination.FullName).ProviderPath
$sourceResolue = (Resolve-Path -LiteralPath $source.FullName).ProviderPath
$sourcePrefixe = $sourceResolue.TrimEnd('\', '/') + [IO.Path]::DirectorySeparatorChar
if ($parent -eq $sourceResolue -or $parent.StartsWith($sourcePrefixe, [StringComparison]::OrdinalIgnoreCase)) {
    throw "La destination doit se trouver en dehors du gabarit dist."
}

$cible = [IO.Path]::GetFullPath((Join-Path $parent $nom))
if ([IO.Path]::GetDirectoryName($cible) -ne $parent) {
    throw "La destination doit rester dans le dossier des candidatures."
}
if (Test-Path -LiteralPath $cible) {
    throw "Cette candidature existe : $cible. La copie est annulee."
}

# Build beside the target so the final rename never replaces an existing site.
$transit = Join-Path $parent ('.candidature-' + [guid]::NewGuid().ToString('N'))
$null = [IO.Directory]::CreateDirectory($transit)
try {
    $transitResolu = (Resolve-Path -LiteralPath $transit).ProviderPath
    if ([IO.Path]::GetDirectoryName($transitResolu) -ne $parent) {
        throw "Le dossier temporaire doit rester dans le dossier des candidatures."
    }
    Copy-Item -LiteralPath $source.FullName -Destination $transitResolu -Recurse -Force
    $distCopie = Join-Path $transitResolu 'dist'
    $json = $profil | ConvertTo-Json -Depth 16
    $javascript = "window.ENTREPRISE = $json;" + [Environment]::NewLine
    [IO.File]::WriteAllText((Join-Path $distCopie 'entreprise.js'), $javascript, [Text.UTF8Encoding]::new($false))
    [IO.Directory]::Move($transitResolu, $cible)
}
finally {
    if (Test-Path -LiteralPath $transit -PathType Container) {
        $nettoyage = (Resolve-Path -LiteralPath $transit).ProviderPath
        if ([IO.Path]::GetDirectoryName($nettoyage) -eq $parent) {
            Remove-Item -LiteralPath $nettoyage -Recurse -Force
        }
    }
}

Join-Path $cible 'dist/index.html'
