$files = Get-ChildItem -Path "C:\Users\Safi Laptop\Desktop\Wahab\D_Group02_EasyLodging_Latest\pages" -Filter *.html -Recurse -File
foreach ($file in $files) {
    $content = Get-Content -Raw -Path $file.FullName
    $new = $content -replace 'src="images/', 'src="../images/'
    $new = $new -replace 'data-cover="images/', 'data-cover="../images/'
    Set-Content -Path $file.FullName -Value $new -Encoding UTF8
}