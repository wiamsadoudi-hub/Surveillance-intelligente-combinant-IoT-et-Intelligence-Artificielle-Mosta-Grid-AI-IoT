#include <WiFi.h>
#include <HTTPClient.h>

const char* ssid = "Annuler";
const char* password = "999ws999";

// تأكد أن هذا الرابط هو آخر رابط Deployment قمت به
String urlBase = "https://script.google.com/macros/s/AKfycbzcLvDSa0YeT6ohm_pbuM6k2k5Jiv7mV5A5k_YnVOWkP1sQWj0vj7bAi66LcMhty762/exec";

struct Commune {
  int id;
  const char* name;
  float lat;
  float lng;
};

Commune communes[32] = {
  {1,  "Mostaganem",            35.937,   0.0897},
  {2,  "Mazagran",              35.8969,  0.0633},
  {3,  "Hassi Mameche",         35.869,   0.052},
  {4,  "Stidia",                35.8322, -0.0125},
  {5,  "Fornaqa",               35.7533, -0.0162},
  {6,  "Ain Nouissy",           35.8015,  0.0512},
  {7,  "El Hassiane",           35.7452, -0.0851},
  {8,  "Mesra",                 35.8415,  0.1658},
  {9,  "Touahria",              35.8893,  0.3208},
  {10, "Ain Sidi Cherif",       35.8302,  0.1255},
  {11, "Mansourah",             35.9069,  0.4462},
  {12, "Bouguirat",             35.7508,  0.2555},
  {13, "Safsaf",                35.8654,  0.2158},
  {14, "Sirat",                 35.7725,  0.19},
  {15, "Souaflia",              35.8155,  0.2854},
  {16, "Ain Tedeles",           35.995,   0.295},
  {17, "Sour",                  36.0,     0.34},
  {18, "Oued El Kheir",          35.95,    0.38},
  {19, "Moghra",                35.933,   0.383},
  {20, "Kheireddine",           35.981,   0.169},
  {21, "Sayada",                35.918,   0.122},
  {22, "Ain Boudinar",           36.009,   0.188},
  {23, "Sidi Lakhdar",           36.1481,  0.4485},
  {24, "Hadjadj",               36.097,   0.325},
  {25, "Abdelmalek Ramdane",    36.1025,  0.2708},
  {26, "Achaacha",              36.242,   0.636},
  {27, "Khadra",                36.1558,  0.4856},
  {28, "Nekmaria",              36.1833,  0.6552},
  {29, "Ouled Maallah",         36.1524,  0.5847},
  {30, "Tazgait",               36.0833,  0.55},
  {31, "Ouled Boughalem",       36.2239,  0.6972},
  {32, "Sidi Ali",              36.096,   0.418}
};

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.println("\nWiFi Connected");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    for(int i=0; i<32; i++){
     float vrms = random(1200, 2400) / 10.0; // 120V - 240V
float irms = random(20, 100) / 10.0;    // 2.0A - 10.0A



      String nameEncoded = String(communes[i].name);
      nameEncoded.replace(" ", "%20");

      String url = urlBase + "?commune=" + String(communes[i].id) +
                   "&name=" + nameEncoded +
                   "&lat=" + String(communes[i].lat, 6) +
                   "&lng=" + String(communes[i].lng, 6) +
                   "&vrms=" + String(vrms) +
                   "&irms=" + String(irms);

      HTTPClient http;
      http.begin(url);
      http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS); // أهم سطر للتصحيح
      int httpCode = http.GET();
      
      if (httpCode > 0) Serial.printf("Sent %s: %d\n", communes[i].name, httpCode);
      http.end();
      delay(5000); // مهلة بسيطة بين كل بلدية وأخرى
    }
  }
  delay(5000); // انتظر 10 ثوانٍ قبل دورة التحديث القادمة
}