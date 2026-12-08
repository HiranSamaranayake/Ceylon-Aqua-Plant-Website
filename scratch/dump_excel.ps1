Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path 'Forest Dept.Common List 2025.xlsx'))
$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/sharedStrings.xml' }
$sr = New-Object System.IO.StreamReader($ssEntry.Open())
[xml]$ssXml = $sr.ReadToEnd()
$sr.Close()
$strings = @()
foreach ($si in $ssXml.sst.si) {
  if ($si.t) {
    if ($si.t -is [string]) { $strings += $si.t }
    elseif ($si.t.'#text') { $strings += $si.t.'#text' }
    else { $strings += $si.InnerText }
  }
  elseif ($si.r) { $strings += (($si.r | ForEach-Object { if ($_.t.'#text') { $_.t.'#text' } elseif ($_.t -is [string]) { $_.t } else { $_.InnerText } }) -join '') }
  else { $strings += '' }
}
$sheetEntries = $zip.Entries | Where-Object { $_.FullName -like 'xl/worksheets/sheet*.xml' }
$out = @()
foreach ($se in $sheetEntries) {
  $out += "=== $($se.FullName) ==="
  $sr2 = New-Object System.IO.StreamReader($se.Open())
  [xml]$sXml = $sr2.ReadToEnd()
  $sr2.Close()
  foreach ($row in $sXml.worksheet.sheetData.row) {
    $vals = @()
    foreach ($c in $row.c) {
      $v = $c.v
      if ($c.t -eq 's' -and $v -ne $null) { $v = $strings[[int]$v] }
      $vals += "$($c.r):$v"
    }
    $out += ($vals -join ' | ')
  }
}
$zip.Dispose()
$out | Out-File -FilePath 'scratch/excel_dump.txt' -Encoding utf8
Write-Host "Wrote $($out.Count) lines"
