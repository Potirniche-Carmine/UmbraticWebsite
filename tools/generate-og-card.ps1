Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$outputPath = Join-Path $PSScriptRoot "..\assets\og-image-v5.png"
$logoPath = Join-Path $PSScriptRoot "..\brand\umbratic-logo-icon.png"

$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$paper = [System.Drawing.Color]::FromArgb(249, 249, 247)
$ink = [System.Drawing.Color]::FromArgb(16, 16, 17)
$muted = [System.Drawing.Color]::FromArgb(63, 63, 67)
$line = [System.Drawing.Color]::FromArgb(222, 222, 217)
$blue = [System.Drawing.Color]::FromArgb(0, 113, 227)
$white = [System.Drawing.Color]::White

$graphics.Clear($paper)

function Add-RoundedRectangle {
  param(
    [System.Drawing.Graphics]$Canvas,
    [System.Drawing.RectangleF]$Rectangle,
    [float]$Radius,
    [System.Drawing.Brush]$Fill,
    [System.Drawing.Pen]$Stroke
  )

  $diameter = $Radius * 2
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddArc($Rectangle.X, $Rectangle.Y, $diameter, $diameter, 180, 90)
  $path.AddArc($Rectangle.Right - $diameter, $Rectangle.Y, $diameter, $diameter, 270, 90)
  $path.AddArc($Rectangle.Right - $diameter, $Rectangle.Bottom - $diameter, $diameter, $diameter, 0, 90)
  $path.AddArc($Rectangle.X, $Rectangle.Bottom - $diameter, $diameter, $diameter, 90, 90)
  $path.CloseFigure()
  if ($Fill) { $Canvas.FillPath($Fill, $path) }
  if ($Stroke) { $Canvas.DrawPath($Stroke, $path) }
  $path.Dispose()
}

$linePen = New-Object System.Drawing.Pen($line, 1)
$logo = [System.Drawing.Image]::FromFile($logoPath)
$graphics.DrawImage($logo, 76, 66, 42, 42)

$brandFont = New-Object System.Drawing.Font("Segoe UI Semibold", 21, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$headlineFont = New-Object System.Drawing.Font("Segoe UI Semibold", 66, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$bodyFont = New-Object System.Drawing.Font("Segoe UI", 27, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

$inkBrush = New-Object System.Drawing.SolidBrush($ink)
$mutedBrush = New-Object System.Drawing.SolidBrush($muted)
$blueBrush = New-Object System.Drawing.SolidBrush($blue)
$graphics.DrawString("Umbratic", $brandFont, $inkBrush, 132, 73)

$headlineFormat = New-Object System.Drawing.StringFormat
$headlineFormat.FormatFlags = [System.Drawing.StringFormatFlags]::LineLimit
$graphics.DrawString("Your company's`nprivate AI platform.", $headlineFont, $inkBrush, ([System.Drawing.RectangleF]::new(70, 190, 680, 180)), $headlineFormat)
$bodyFormat = New-Object System.Drawing.StringFormat
$bodyFormat.FormatFlags = [System.Drawing.StringFormatFlags]::LineLimit
$bodyFormat.Trimming = [System.Drawing.StringTrimming]::Word
$graphics.DrawString("Runs in your environment. Operated for you.", $bodyFont, $mutedBrush, ([System.Drawing.RectangleF]::new(77, 386, 620, 105)), $bodyFormat)

$markFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 243, 243, 240))
Add-RoundedRectangle -Canvas $graphics -Rectangle ([System.Drawing.RectangleF]::new(806, 148, 314, 334)) -Radius 42 -Fill $markFill -Stroke $linePen
$graphics.DrawImage($logo, 845, 187, 236, 236)

$bluePen = New-Object System.Drawing.Pen($blue, 5)
$bluePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$bluePen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$graphics.DrawLine($bluePen, 78, 502, 180, 502)

$footerFont = New-Object System.Drawing.Font("Segoe UI Semibold", 14, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("UMBRATIC.AI", $footerFont, $mutedBrush, 78, 560)

$bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)

$footerFont.Dispose()
$headlineFormat.Dispose()
$bodyFormat.Dispose()
$brandFont.Dispose()
$headlineFont.Dispose()
$bodyFont.Dispose()
$inkBrush.Dispose()
$mutedBrush.Dispose()
$blueBrush.Dispose()
$markFill.Dispose()
$bluePen.Dispose()
$linePen.Dispose()
$logo.Dispose()
$graphics.Dispose()
$bitmap.Dispose()

Write-Output $outputPath
