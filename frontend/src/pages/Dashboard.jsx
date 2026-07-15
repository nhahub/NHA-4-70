import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Shirt,
  Heart,
  RefreshCw,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Sun,
  MapPin,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
} from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const OCCASIONS = [
  { value: "any", label: "Any" },
  { value: "casual", label: "Casual" },
  { value: "formal", label: "Formal" },
];

const WeatherIcon = ({ condition }) => {
  switch (condition) {
    case "Clear":
      return <Sun size={110} className="text-yellow-300" />;

    case "Clouds":
      return <Cloud size={110} className="text-white" />;

    case "Rain":
      return <CloudRain size={110} className="text-white" />;

    case "Snow":
      return <CloudSnow size={110} className="text-white" />;

    case "Thunderstorm":
      return <CloudLightning size={110} className="text-yellow-200" />;

    default:
      return <CloudSun size={110} className="text-white" />;
  }
};

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [city, setCity] = useState("Cairo");
  const [weather, setWeather] = useState(null);
  const [occasion, setOccasion] = useState("any");
  const [outfits, setOutfits] = useState([]);
  const [description, setDescription] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
  api
    .get("/wardrobe")
    .then(({ data }) => setItems(data))
    .catch(() => {})
    .finally(() => setLoadingItems(false));

  fetchWeather();
}, []);
useEffect(() => {
  if (!city.trim()) return;

  const timer = setTimeout(() => {
    fetchWeather();
  }, 500);

  return () => clearTimeout(timer);
}, [city]);

  async function fetchWeather() {
    try {
      const { data } = await api.get("/weather", { params: { city } });
      setWeather(data);
      console.log(data);
      return data;
    } catch (err) {
      setError("Couldn't fetch weather — check your OPENWEATHER_API_KEY, or generate without it.");
      return null;
    }
  }

  async function handleGenerate() {
  setGenerating(true);
  setError(null);
  setSaved(false);

  try {
    const w = await fetchWeather();

    const { data } = await api.post("/outfit/generate", {
      occasion,
      weather: w
        ? {
            temp: w.temp,
            condition: w.condition,
          }
        : undefined,
    });

    setOutfits(data.outfits || []);
    setDescription(data.description || "");
  } catch (err) {
    setError(
      err.response?.data?.error ||
        "Couldn't generate outfit suggestions."
    );

    setOutfits([]);
  } finally {
    setGenerating(false);
  }
}
  async function handleSaveFavorite(outfit) {
  try {
    await api.post("/favorites", {
      outfit: {
        ...outfit,
        description,
      },
    });

    setSaved(true);
  } catch {
    setError("Failed to save favorite.");
  }
}

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl font-semibold text-plum-950 dark:text-ivory-100">
        Hi {user?.name?.split(" ")[0]},
      </h1>
      <p className="text-plum-800/70 dark:text-ivory-200/60 mt-1 mb-8">Here's what's happening in your closet.</p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <SummaryCard icon={Shirt} label="Items catalogued" value={loadingItems ? "…" : items.length} />
        <Link to="/wardrobe" className="block">
          <SummaryCard icon={RefreshCw} label="Manage wardrobe" value="Open" clickable />
        </Link>
        <Link to="/favorites" className="block">
          <SummaryCard icon={Heart} label="Saved outfits" value="View" clickable />
        </Link>
      </div>
{weather && (
  <div className="mb-8">
    <div className="rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white p-6 shadow-lg">
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold">
            Today's Weather
          </h2>

          <p className="text-blue-100 mt-1">
            {weather.city}, {weather.country}
          </p>

          <h1 className="text-5xl font-bold mt-4">
            {weather.temp}°C
          </h1>

          <p className="capitalize text-lg">
            {weather.description}
          </p>

          <div className="grid grid-cols-2 gap-3 mt-5 text-sm">

            <div className="flex items-center gap-2">
              <Thermometer size={18}/>
              Feels like {weather.feelsLike}°
            </div>

            <div className="flex items-center gap-2">
              <Droplets size={18}/>
              {weather.humidity}% Humidity
            </div>

            <div className="flex items-center gap-2">
              <Wind size={18}/>
              {weather.wind} m/s
            </div>

            <div className="flex items-center gap-2">
              <Gauge size={18}/>
              {weather.pressure} hPa
            </div>

          </div>
        </div>

        
           <WeatherIcon condition={weather?.condition} />

      </div>
    </div>
  </div>
)}
      <div className="rounded-2xl bg-ivory-100 dark:bg-plum-900 border border-plum-800/5 dark:border-ivory-100/5 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles size={18} className="text-brass-500" />
          <h2 className="font-display text-xl font-semibold text-plum-950 dark:text-ivory-100">Generate an outfit</h2>
        </div>

        <div className="flex flex-wrap items-end gap-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-plum-800 dark:text-ivory-200 mb-1">City</label>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-ivory-50 dark:bg-plum-800">
              <CloudSun size={15} className="text-plum-700/50 dark:text-ivory-200/50" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent outline-none text-sm text-plum-950 dark:text-ivory-100 w-28"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-plum-800 dark:text-ivory-200 mb-1">Occasion</label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="px-3 py-2 rounded-lg bg-ivory-50 dark:bg-plum-800 text-sm text-plum-950 dark:text-ivory-100 outline-none"
            >
              {OCCASIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating || items.length === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-plum-600 hover:bg-plum-700 disabled:opacity-50 text-ivory-50 text-sm font-semibold transition-colors"
          >
            <Sparkles size={15} /> {generating ? "Generating…" : "Generate outfit"}
          </button>
        </div>

        {items.length === 0 && !loadingItems && (
          <p className="text-sm text-plum-800/60 dark:text-ivory-200/50">
            Add a few items to your{" "}
            <Link to="/wardrobe" className="text-plum-600 dark:text-brass-300 font-semibold hover:underline">
              wardrobe
            </Link>{" "}
            before generating an outfit.
          </p>
        )}

        {error && <p className="text-sm text-rust-500 mb-4">{error}</p>}

        {outfits.length > 0 && (
  <div>
    <div className="grid md:grid-cols-3 gap-6 mb-6">
      {outfits.map((outfit, index) => (
        <div
          key={index}
          className="rounded-2xl border border-plum-800/10 dark:border-ivory-100/10 bg-ivory-50 dark:bg-plum-800 p-4"
        >
          <h3 className="font-display text-lg font-semibold text-plum-950 dark:text-ivory-100 mb-4">
            Outfit {index + 1}
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {["top", "bottom", "shoes"].map((slot) => (
              <div key={slot}>
                <div className="aspect-square rounded-xl overflow-hidden bg-ivory-200 dark:bg-plum-700 flex items-center justify-center">
                  {outfit[slot]?.imageUrl ? (
                    <img
                      src={outfit[slot].imageUrl}
                      alt={outfit[slot].name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Shirt
                      size={28}
                      className="text-plum-700/30 dark:text-ivory-200/20"
                    />
                  )}
                </div>

                <p className="mt-2 text-xs uppercase text-plum-700/50 dark:text-ivory-200/40">
                  {slot}
                </p>

                <p className="text-sm font-medium text-plum-950 dark:text-ivory-100">
                  {outfit[slot]?.name}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => handleSaveFavorite(outfit)}
            className="mt-5 w-full rounded-full bg-brass-500 hover:bg-brass-600 py-2 text-sm font-semibold text-plum-950 transition"
          >
            <Heart size={15} className="inline mr-2" />
            Save Outfit
          </button>
        </div>
      ))}
    </div>

    <div className="rounded-xl bg-plum-50 dark:bg-plum-950 p-5 border border-plum-800/10 dark:border-ivory-100/10 mb-6">
      <h3 className="font-display text-lg font-semibold mb-3 text-plum-950 dark:text-ivory-100">
        🤖 AI Fashion Review
      </h3>

      <p className="text-sm leading-7 text-plum-800 dark:text-ivory-200 whitespace-pre-line">
        {description}
      </p>
    </div>

    <button
      onClick={handleGenerate}
      disabled={generating}
      className="flex items-center gap-2 px-6 py-3 rounded-full bg-plum-600 hover:bg-plum-700 text-white font-semibold transition"
    >
      <RefreshCw size={16} />
      {generating ? "Generating..." : "Generate More"}
    </button>
  </div>       
  )}  
      </div>
    </div>
    );
}

function SummaryCard({ icon: Icon, label, value, clickable }) {
  return (
    <div
      className={`rounded-2xl p-5 bg-ivory-100 dark:bg-plum-900 border border-plum-800/5 dark:border-ivory-100/5 flex items-center gap-4 ${
        clickable ? "hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer" : ""
      }`}
    >
      <div className="w-11 h-11 rounded-full bg-plum-600/10 dark:bg-brass-400/10 flex items-center justify-center">
        <Icon size={18} className="text-plum-600 dark:text-brass-400" />
      </div>
      <div>
        <p className="text-xs text-plum-700/60 dark:text-ivory-200/50">{label}</p>
        <p className="font-display text-lg font-semibold text-plum-950 dark:text-ivory-100">{value}</p>
      </div>
    </div>
  );
}
