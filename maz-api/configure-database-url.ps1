$ErrorActionPreference = 'Stop'

$envPath = Join-Path $PSScriptRoot '.env'
if (-not (Test-Path -LiteralPath $envPath -PathType Leaf)) {
    throw 'maz-api\.env was not found. Create it from .env.example first.'
}

$passwordSecure = $null
$passwordBstr = [IntPtr]::Zero
$passwordText = $null
$encodedPassword = $null
$databaseUrl = $null
$envText = $null
$updatedText = $null
$dbUrlMatches = $null
$fileBytes = $null
$outputBytes = $null
$withPreamble = $null
$preamble = $null
$replacement = $null
$prefix = $null
$utf8 = $null

try {
    $fileBytes = [System.IO.File]::ReadAllBytes($envPath)
    $hasUtf8Bom = $fileBytes.Length -ge 3 -and
        $fileBytes[0] -eq 0xEF -and $fileBytes[1] -eq 0xBB -and $fileBytes[2] -eq 0xBF
    $byteOffset = if ($hasUtf8Bom) { 3 } else { 0 }
    $utf8 = [System.Text.UTF8Encoding]::new($false, $true)
    $envText = $utf8.GetString($fileBytes, $byteOffset, $fileBytes.Length - $byteOffset)

    $pattern = '(?m)^([ \t]*DATABASE_URL[ \t]*=)[^\r\n]*'
    $dbUrlMatches = [System.Text.RegularExpressions.Regex]::Matches($envText, $pattern)
    if ($dbUrlMatches.Count -ne 1) {
        throw 'Expected exactly one DATABASE_URL entry in maz-api\.env.'
    }

    $passwordSecure = Read-Host -Prompt 'PostgreSQL password' -AsSecureString
    if ($passwordSecure.Length -eq 0) {
        throw 'The PostgreSQL password cannot be empty.'
    }

    $passwordBstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($passwordSecure)
    $passwordText = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordBstr)
    $encodedPassword = [Uri]::EscapeDataString($passwordText)
    $databaseUrl = "postgresql://postgres:$encodedPassword@localhost:5432/maz_db?schema=public"

    $prefix = $dbUrlMatches[0].Groups[1].Value
    $replacement = [System.Text.RegularExpressions.MatchEvaluator]{
        param($match)
        $prefix + '"' + $databaseUrl + '"'
    }
    $updatedText = [System.Text.RegularExpressions.Regex]::Replace(
        $envText,
        $pattern,
        $replacement,
        1
    )

    $outputBytes = $utf8.GetBytes($updatedText)
    if ($hasUtf8Bom) {
        $preamble = $utf8.GetPreamble()
        $withPreamble = New-Object byte[] ($preamble.Length + $outputBytes.Length)
        [Array]::Copy($preamble, 0, $withPreamble, 0, $preamble.Length)
        [Array]::Copy($outputBytes, 0, $withPreamble, $preamble.Length, $outputBytes.Length)
        $outputBytes = $withPreamble
    }
    [System.IO.File]::WriteAllBytes($envPath, $outputBytes)

    Write-Host 'DATABASE_URL updated. Other environment settings were left unchanged.'
}
finally {
    if ($passwordBstr -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordBstr)
    }
    if ($null -ne $passwordSecure) {
        $passwordSecure.Dispose()
    }

    $passwordSecure = $null
    $passwordBstr = [IntPtr]::Zero
    $passwordText = $null
    $encodedPassword = $null
    $databaseUrl = $null
    $envText = $null
    $updatedText = $null
    $dbUrlMatches = $null
    $fileBytes = $null
    $outputBytes = $null
    $withPreamble = $null
    $preamble = $null
    $replacement = $null
    $prefix = $null
    $utf8 = $null
}
