import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;
const apiKey = process.env.GOOGLE_MAPS_API_KEY;

app.get("/", (_req, res) => {
    const mapStyleJson = [
        {
            "featureType": "poi.attraction",
            "stylers": [
            {
                "visibility": "off"
            }
            ]
        },
        {
            "featureType": "poi.business",
            "stylers": [
            {
                "visibility": "off"
            }
            ]
        },
        {
            "featureType": "transit.station.bus",
            "stylers": [
            {
                "visibility": "off"
            }
            ]
        }
    ];

  const html = `
  <!DOCTYPE html>
  <html lang="ja">
    <head>
      <meta charset="UTF-8" />
      <title>Google Map Sample</title>
      <style>
        html, body { height:100%; margin:0; padding:0; }
        #map { height:100%; width:100%; }
      </style>
      <script
        src="https://maps.googleapis.com/maps/api/js?key=${apiKey}">
      </script>
        <script>
            function initMap() {
                const pos = { lat: 35.61, lng: 139.61 };
                const map = new google.maps.Map(
                    document.getElementById("map"),
                    {
                        center: pos,
                        zoom: 16,
                        styles: ${JSON.stringify(mapStyleJson)},
                        zoomControl: false,          // 画面右下の「＋−」ボタン非表示
                        scrollwheel: false,          // マウスホイールでのズーム無効
                        disableDoubleClickZoom: true // ダブルクリックズーム無効
                    }
                );
                
                // GeoJSONを読み込んで描画
                map.data.loadGeoJson("/geo/kawasaki_takatsu.json");
                // スタイルを点線に変更
                map.data.setStyle({
                    fillColor: "transparent",
                    strokeColor: "#fc5757ff",
                    strokeWeight: 2,
                    strokeOpacity: 1,
                    clickable: false
                });

                // markerの表示例
                // new google.maps.Marker({ position: pos, map });
            }
            window.onload = initMap;
        </script>
    </head>
    <body><div id="map"></div></body>
  </html>`;
  res.send(html);
});

app.use("/geo", express.static(path.join(__dirname, "../geo")));


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
