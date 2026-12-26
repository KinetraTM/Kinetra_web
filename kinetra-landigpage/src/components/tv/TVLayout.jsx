import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import useSynthAudio from "../../Hook/useSynthAudio";
import { useOnboarding } from "../../Hook/useOnboarding";
import { CHANNELS, getChannelIndex } from "../../data/channels";
import CRTScreen from "./CRTScreen";
import ControlPanel from "./ControlPanel";
import OnboardingTour from "../onboarding/OnboardingTour";

/* Layout persistente: el chasis, la perilla de volumen y el estado de POWER
   viven aquí, fuera de las rutas. Solo el contenido del tubo cambia (Outlet). */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrapChannel = (value) =>
  ((value % CHANNELS.length) + CHANNELS.length) % CHANNELS.length;

/* Etiquetas de las páginas legales: no son canales del dial, pero el OSD
   no debe anunciarlas como "sin señal". */
const PAGE_INFO = {
  "/terminos": { code: "DOC", name: "TÉRMINOS" },
  "/privacidad": { code: "DOC", name: "PRIVACIDAD" },
};

export default function TVLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isActive: tourActive } = useOnboarding();
  const channelIndex = getChannelIndex(location.pathname);
  const channel = Math.max(channelIndex, 0);
  const channelInfo = CHANNELS[channelIndex];

  const [power, setPower] = useState(true);
  const [phase, setPhase] = useState("on");
  const [volume, setVolume] = useState(50);
  const [colorMode] = useState(0);
  const [osd, setOsd] = useState(null);
  const [burst, setBurst] = useState(false);
  const [degauss] = useState(false);

  const timers = useRef([]);
  const messageId = useRef(0);
  const transitioning = useRef(false);
  const powerRef = useRef(power);
  const channelRef = useRef(channelIndex);
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    powerRef.current = power;
  }, [power]);

  useEffect(() => {
    channelRef.current = channelIndex;
  }, [channelIndex]);

  const { playClick, playStatic, playPower } = useSynthAudio(volume);

  const later = useCallback((callback, delay) => {
    timers.current.push(window.setTimeout(callback, delay));
  }, []);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const showOsd = useCallback(
    (text, tone = "cyan") => {
      messageId.current += 1;
      const id = messageId.current;
      setOsd({ id, text, tone });
      later(
        () => setOsd((current) => (current?.id === id ? null : current)),
        2000,
      );
    },
    [later],
  );

  /* Navegación secuencial: el router es la única fuente de verdad del canal. */
  const changeChannel = useCallback(
    (next) => {
      if (!powerRef.current || transitioning.current) return;
      const target = wrapChannel(next);
      if (target === channelRef.current) return;
      navigate(CHANNELS[target].path);
    },
    [navigate],
  );

  const adjustVolume = useCallback(
    (next) => {
      /* Con el tubo apagado el panel no tiene energía: solo queda el tacto. */
      if (!powerRef.current) return;
      const target = clamp(next, 0, 100);
      if (target === volume) return;
      setVolume(target);
      playClick();
      const filled = Math.round(target / 10);
      const bar = `${"█".repeat(filled)}${"─".repeat(10 - filled)} ${target}%`;
      showOsd(`VOL ${bar}`, "green");
    },
    [playClick, showOsd, volume],
  );

  const togglePower = useCallback(() => {
    if (transitioning.current) return;
    transitioning.current = true;

    if (power) {
      playPower(false);
      setPhase("collapse");
      later(() => {
        setPower(false);
        setPhase("off");
        setOsd(null);
        transitioning.current = false;
      }, 430);
      return;
    }

    setPower(true);
    setPhase("start");
    playPower(true);
    showOsd("KINETRA", "cyan");
    /* Cada encendido vuelve a sintonizar CH 01 · Inicio. */
    if (channelRef.current !== 0) navigate(CHANNELS[0].path);
    later(() => {
      setPhase("on");
      transitioning.current = false;
      const info = CHANNELS[channelRef.current];
      showOsd(
        info ? `${info.code} · ${info.name}` : "CH 404 · SIN SEÑAL",
        info ? "cyan" : "coral",
      );
    }, 1500);
  }, [later, navigate, playPower, power, showOsd]);

  /* Ráfaga de nieve + OSD en cada cambio de ruta, sin reiniciar la tele.
     Las anclas internas (hash) no disparan la ráfaga. */
  useEffect(() => {
    if (previousPathname.current === location.pathname) return;
    previousPathname.current = location.pathname;
    if (!powerRef.current) return;
    /* El encendido ya trae su propia secuencia de OSD/nieve. */
    if (transitioning.current) return;
    setBurst(true);
    playStatic();
    const info =
      CHANNELS[getChannelIndex(location.pathname)] ??
      PAGE_INFO[location.pathname];
    showOsd(
      info ? `${info.code} · ${info.name}` : "CH 404 · SIN SEÑAL",
      info ? "cyan" : "coral",
    );
    later(() => setBurst(false), 220);
  }, [location.key, location.pathname, later, playStatic, showOsd]);

  useEffect(() => {
    const onKeyDown = (event) => {
      /* Con el recorrido activo los atajos de canal quedan en pausa. */
      if (tourActive) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName))
        return;
      if (event.key === "ArrowUp") {
        event.preventDefault();
        changeChannel(channelRef.current - 1);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        changeChannel(channelRef.current + 1);
      } else if (/^[1-8]$/.test(event.key)) {
        event.preventDefault();
        changeChannel(Number(event.key) - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [changeChannel, tourActive]);

  return (
    <div className="tv-app">
      <div className="tv-body">
        <CRTScreen
          burst={burst}
          degauss={degauss}
          colorMode={colorMode}
          phase={phase}
          osd={osd}
        >
          <Outlet />
        </CRTScreen>

        <ControlPanel
          channel={channel}
          channelLabel={channelInfo?.code ?? "CH --"}
          volume={volume}
          power={power}
          onChannelChange={changeChannel}
          onVolumeChange={adjustVolume}
          onPower={togglePower}
          onInteract={playClick}
        />
      </div>
      <div className="tv-app__feet" aria-hidden="true">
        <span />
        <span />
      </div>
      <OnboardingTour />
    </div>
  );
}
