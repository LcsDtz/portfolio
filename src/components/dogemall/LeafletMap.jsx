import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/hooks.js';

const PAW =
  '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><ellipse cx="6" cy="11" rx="2.3" ry="3"/><ellipse cx="10.5" cy="6.5" rx="2.3" ry="3.2"/><ellipse cx="16" cy="6.5" rx="2.3" ry="3.2"/><ellipse cx="20" cy="11" rx="2.3" ry="3"/><path d="M12 12c-3.5 0-6 3.5-6 6 0 2 1.7 2.8 3.5 2.3 1-.3 1.7-.6 2.5-.6s1.5.3 2.5.6c1.8.5 3.5-.3 3.5-2.3 0-2.500-2.500-6-6-6z"/></svg>';

const icon = (m, on) =>
  L.divIcon({
    className: 'dg-pin',
    html: `<span class="dg-pin__dot${m.kind === 'friend' ? ' is-friend' : ''}${on ? ' is-on' : ''}">${PAW}</span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });

// Carte interactive (Leaflet + fond OpenStreetMap, sans clé d'API). Aucune position de l'appareil n'est demandée.
export default function LeafletMap({ markers, selectedId, onSelect, mode }) {
  const el = useRef(null);
  const map = useRef(null);
  const layer = useRef(null);
  const fitted = useRef('');
  const reduce = useReducedMotion();

  useEffect(() => {
    const m = L.map(el.current, { minZoom: 2, maxZoom: 17, worldCopyJump: true, scrollWheelZoom: false, zoomSnap: 0.5 }).setView([47, 8], 4);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 17,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(m);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    const t = setTimeout(() => m.invalidateSize(), 60);
    return () => {
      clearTimeout(t);
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    layer.current.clearLayers();
    markers.forEach((mk) => {
      L.marker([mk.lat, mk.lng], { icon: icon(mk, mk.id === selectedId), title: mk.label, alt: mk.label, keyboard: true, riseOnHover: true })
        .on('click', () => onSelect(mk.id))
        .addTo(layer.current);
    });
    const key = `${mode}:${markers.length}`;
    if (fitted.current !== key && markers.length) {
      fitted.current = key;
      m.fitBounds(L.latLngBounds(markers.map((x) => [x.lat, x.lng])), { padding: [46, 46], maxZoom: 6, animate: !reduce });
    }
  }, [markers, selectedId, mode, onSelect, reduce]);

  useEffect(() => {
    const m = map.current;
    const mk = markers.find((x) => x.id === selectedId);
    if (m && mk) m.flyTo([mk.lat, mk.lng], Math.max(m.getZoom(), 6), { animate: !reduce, duration: 0.6 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  return <div ref={el} className="dg-leaflet" role="application" aria-label="Carte interactive des rencontres fictives" />;
}
