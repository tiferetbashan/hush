# בונה את index.html מתוך wireframe.json ו-template.html (עד שיותקן Node ואפשר יהיה להריץ את wireframe.mjs של הסקיל)
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$json = [IO.File]::ReadAllText((Join-Path $here 'wireframe.json'), [Text.Encoding]::UTF8)
$tpl  = [IO.File]::ReadAllText((Join-Path $here 'template.html'), [Text.Encoding]::UTF8)
$out  = $tpl.Replace('/*DATA*/', $json.Trim())
[IO.File]::WriteAllText((Join-Path $here 'index.html'), $out, (New-Object Text.UTF8Encoding $false))
"index.html built"
