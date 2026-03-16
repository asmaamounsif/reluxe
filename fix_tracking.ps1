$f = 'C:/Users/HP/Desktop/sb-outlet-revival-reluxe/frontend/src/pages/OrderTracking.tsx'
$txt = [IO.File]::ReadAllText($f, [Text.UTF8Encoding]::new($false))
$txt2 = $txt -replace 'Paiement .+ la r.+ception', "{t('tracking.order_item.payment_method')}"
[IO.File]::WriteAllText($f, $txt2, [Text.UTF8Encoding]::new($false))
Write-Host 'done'
