import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Download, CheckCircle, Play } from 'lucide-react';

interface Tutorial {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  steps: TutorialStep[];
  components: string[];
  code: string;
}

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  code?: string;
  image?: string;
  completed?: boolean;
}

const Tutorials: React.FC = () => {
  const [expandedTutorial, setExpandedTutorial] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<{ [key: string]: boolean }>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const tutorials: Tutorial[] = [
    {
      id: 1,
      title: 'Arduino Temperature Sensor Setup',
      description: 'Learn how to build a temperature monitoring system using DHT22 sensor',
      difficulty: 'beginner',
      duration: '30 mins',
      components: ['Arduino Uno', 'DHT22 Sensor', '16x2 LCD Display', 'Breadboard', 'Jumper Wires'],
      code: `#include <DHT.h>
#include <LiquidCrystal.h>

#define DHTPIN 2
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  Serial.begin(9600);
  lcd.begin(16, 2);
  dht.begin();
}

void loop() {
  float temp = dht.readTemperature();
  float humidity = dht.readHumidity();
  
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(temp);
  lcd.print("C");
  
  lcd.setCursor(0, 1);
  lcd.print("Humidity: ");
  lcd.print(humidity);
  lcd.print("%");
  
  delay(2000);
}`,
      steps: [
        {
          id: 1,
          title: 'Wire the DHT22 Sensor',
          description: 'Connect the DHT22 sensor to digital pin 2, VCC to 5V, and GND to ground.',
          image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg'
        },
        {
          id: 2,
          title: 'Connect LCD Display',
          description: 'Wire the 16x2 LCD display to the specified digital pins for data communication.',
          image: 'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg'
        },
        {
          id: 3,
          title: 'Upload the Code',
          description: 'Copy and upload the provided Arduino code to your board.',
          code: 'Arduino IDE > Tools > Board > Arduino Uno'
        },
        {
          id: 4,
          title: 'Test the System',
          description: 'Power on your Arduino and verify temperature readings on the LCD display.'
        }
      ]
    },
    {
      id: 2,
      title: 'NodeMCU WiFi Weather Station',
      description: 'Build an internet-connected weather station with cloud data logging',
      difficulty: 'intermediate',
      duration: '45 mins',
      components: ['NodeMCU', 'BME280 Sensor', 'OLED Display', 'Breadboard'],
      code: `#include <ESP8266WiFi.h>
#include <BME280I2C.h>
#include <Wire.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

BME280I2C bme;

void setup() {
  Serial.begin(115200);
  Wire.begin();
  
  if (!bme.begin()) {
    Serial.println("BME280 sensor not found!");
    while (1);
  }
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }
}`,
      steps: [
        {
          id: 1,
          title: 'Setup NodeMCU',
          description: 'Install ESP8266 board package in Arduino IDE and select NodeMCU board.'
        },
        {
          id: 2,
          title: 'Wire BME280 Sensor',
          description: 'Connect BME280 to NodeMCU using I2C protocol (SDA to D2, SCL to D1).'
        },
        {
          id: 3,
          title: 'Configure WiFi',
          description: 'Update the code with your WiFi credentials and upload to NodeMCU.'
        }
      ]
    },
    {
      id: 3,
      title: 'ESP32 Smart Home Controller',
      description: 'Create a comprehensive home automation system',
      difficulty: 'advanced',
      duration: '90 mins',
      components: ['ESP32', '4-Channel Relay', 'Blynk App', 'AC Appliances'],
      code: `#define BLYNK_TEMPLATE_ID "YOUR_TEMPLATE_ID"
#define BLYNK_DEVICE_NAME "Smart Home"

#include <WiFi.h>
#include <BlynkSimpleEsp32.h>

char auth[] = "YOUR_AUTH_TOKEN";
char ssid[] = "YOUR_WIFI_SSID";
char pass[] = "YOUR_WIFI_PASSWORD";

const int relay1 = 2;
const int relay2 = 4;
const int relay3 = 16;
const int relay4 = 17;

void setup() {
  pinMode(relay1, OUTPUT);
  pinMode(relay2, OUTPUT);
  pinMode(relay3, OUTPUT);
  pinMode(relay4, OUTPUT);
  
  Blynk.begin(auth, ssid, pass);
}`,
      steps: [
        {
          id: 1,
          title: 'Setup Blynk Account',
          description: 'Create Blynk account and configure new device template.'
        },
        {
          id: 2,
          title: 'Wire Relay Module',
          description: 'Connect 4-channel relay module to ESP32 GPIO pins safely.'
        },
        {
          id: 3,
          title: 'Install Blynk App',
          description: 'Download Blynk app and create control interface for your appliances.'
        }
      ]
    }
  ];

  const copyCode = async (code: string, tutorialId: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(`${tutorialId}`);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const toggleStep = (tutorialId: number, stepId: number) => {
    const key = `${tutorialId}-${stepId}`;
    setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'intermediate': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="tutorials" className="py-20 bg-gradient-to-br from-green-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Step-by-Step <span className="text-green-700 dark:text-green-400">Tutorials</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive guides to help you build amazing IoT projects from scratch
          </p>
        </div>

        <div className="space-y-8">
          {tutorials.map((tutorial, index) => (
            <div
              key={tutorial.id}
              className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden transition-all duration-500 animate-fadeInUp"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div 
                className="p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                onClick={() => setExpandedTutorial(expandedTutorial === tutorial.id ? null : tutorial.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {tutorial.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                        {tutorial.difficulty}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {tutorial.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                      {tutorial.description}
                    </p>
                  </div>
                  <div className="ml-4">
                    {expandedTutorial === tutorial.id ? (
                      <ChevronUp className="h-6 w-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              {expandedTutorial === tutorial.id && (
                <div className="border-t border-gray-200 dark:border-gray-600 animate-slideDown">
                  {/* Components List */}
                  <div className="p-6 border-b border-gray-100 dark:border-gray-600">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Required Components:</h4>
                    <div className="flex flex-wrap gap-2">
                      {tutorial.components.map((component, compIndex) => (
                        <span
                          key={compIndex}
                          className="px-3 py-1 bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 rounded-full text-sm"
                        >
                          {component}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="p-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Tutorial Steps:</h4>
                    <div className="space-y-4">
                      {tutorial.steps.map((step) => {
                        const stepKey = `${tutorial.id}-${step.id}`;
                        const isCompleted = completedSteps[stepKey];

                        return (
                          <div
                            key={step.id}
                            className={`border rounded-lg p-4 transition-all duration-300 ${
                              isCompleted 
                                ? 'border-green-300 bg-green-50 dark:border-green-600 dark:bg-green-900/20' 
                                : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-600'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => toggleStep(tutorial.id, step.id)}
                                className={`mt-1 transition-colors duration-200 ${
                                  isCompleted ? 'text-green-600' : 'text-gray-400 hover:text-green-600'
                                }`}
                              >
                                <CheckCircle className="h-5 w-5" />
                              </button>
                              <div className="flex-1">
                                <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                                  Step {step.id}: {step.title}
                                </h5>
                                <p className="text-gray-600 dark:text-gray-300 mb-3">
                                  {step.description}
                                </p>
                                
                                {step.code && (
                                  <div className="bg-gray-800 rounded-md p-3 mt-3">
                                    <div className="flex justify-between items-center mb-2">
                                      <span className="text-green-400 text-sm">Code:</span>
                                      <button
                                        onClick={() => copyCode(step.code!, tutorial.id)}
                                        className="text-gray-400 hover:text-white transition-colors duration-200"
                                      >
                                        <Copy className="h-4 w-4" />
                                      </button>
                                    </div>
                                    <code className="text-white text-sm">{step.code}</code>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Full Code Section */}
                    <div className="mt-8 bg-gray-800 rounded-lg overflow-hidden">
                      <div className="flex justify-between items-center p-4 bg-gray-700">
                        <h5 className="text-white font-medium">Complete Code</h5>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => copyCode(tutorial.code, tutorial.id)}
                            className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded transition-colors duration-200"
                          >
                            {copiedCode === `${tutorial.id}` ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                            <span>Copy</span>
                          </button>
                          <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors duration-200">
                            <Download className="h-4 w-4" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                      <pre className="p-4 text-green-400 text-sm overflow-x-auto">
                        <code>{tutorial.code}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Tutorials Coming Soon */}
        <div className="mt-16 text-center">
          <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg">
            <Play className="h-12 w-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">More Tutorials Coming Soon</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We're working on additional tutorials covering ESP32, Bluetooth, and advanced IoT concepts.
            </p>
            <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
              Subscribe for Updates
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tutorials;