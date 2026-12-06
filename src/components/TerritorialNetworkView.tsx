import { CalendarDays, MapPin, Plus, Sprout, Users, Shield } from 'lucide-react';
import { useState } from 'react';
import { type CommunityEvent } from '../data/libraryExtensions';
import {
  BIOREGIONS,
  DIMENSIONS,
  type BioregionProfile,
  type SeedLot,
  type TerritorialNode
} from '../data/permacultureCatalog';

interface TerritorialNetworkViewProps {
  bioregion: BioregionProfile;
  nodes: TerritorialNode[];
  seedLots: SeedLot[];
  events: CommunityEvent[];
  onAddNode: (node: Omit<TerritorialNode, 'id'>) => void;
  onRequestSeedPacket: (seedId: string) => void;
  onAddSeedLot: (lot: Omit<SeedLot, 'id'>) => void;
  onToggleEventRsvp: (eventId: string) => void;
  onAddEvent: (event: Omit<CommunityEvent, 'id' | 'rsvped'>) => void;
}

export function TerritorialNetworkView({
  bioregion,
  nodes,
  seedLots,
  events,
  onAddNode,
  onRequestSeedPacket,
  onAddSeedLot,
  onToggleEventRsvp,
  onAddEvent
}: TerritorialNetworkViewProps) {
  const [nodeTypeFilter, setNodeTypeFilter] = useState<string>('all');
  const [showNodeForm, setShowNodeForm] = useState(false);
  const [nodeName, setNodeName] = useState('');
  const [nodeType, setNodeType] = useState<TerritorialNode['type']>('Barrio piloto');
  const [nodeLocality, setNodeLocality] = useState('');
  const [nodeDescription, setNodeDescription] = useState('');
  const [nodeNeed, setNodeNeed] = useState('');
  const [nodeError, setNodeError] = useState<string | null>(null);

  const [eventFormatFilter, setEventFormatFilter] = useState<string>('all');
  const [onlyBioEvents, setOnlyBioEvents] = useState<boolean>(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocality, setEventLocality] = useState('');
  const [eventFormat, setEventFormat] = useState<CommunityEvent['format']>('Minga presencial');
  const [eventOrganizer, setEventOrganizer] = useState('');
  const [eventSeats, setEventSeats] = useState('15');
  const [eventDescription, setEventDescription] = useState('');
  const [eventError, setEventError] = useState<string | null>(null);

  const [showSeedForm, setShowSeedForm] = useState(false);
  const [seedSpecies, setSeedSpecies] = useState('');
  const [seedVariety, setSeedVariety] = useState('');
  const [seedLocality, setSeedLocality] = useState('');
  const [seedPackets, setSeedPackets] = useState('12');
  const [seedSteward, setSeedSteward] = useState('');
  const [seedError, setSeedError] = useState<string | null>(null);

  const filteredNodes = nodes.filter((n) =>
    nodeTypeFilter === 'all' ? true : n.type === nodeTypeFilter
  );

  const filteredEvents = events.filter((ev) => {
    const matchesFormat = eventFormatFilter === 'all' ? true : ev.format === eventFormatFilter;
    const matchesBio = onlyBioEvents ? ev.bioregionId === bioregion.id : true;
    return matchesFormat && matchesBio;
  });

  const handleCreateNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeName.trim() || !nodeLocality.trim() || !nodeDescription.trim()) {
      setNodeError('Completá nombre, localidad y descripción de la experiencia.');
      return;
    }
    setNodeError(null);
    onAddNode({
      name: nodeName.trim(),
      type: nodeType,
      bioregionId: bioregion.id,
      locality: nodeLocality.trim(),
      focusDimensions: ['agua', 'suelo_alimentos'],
      validationLevel: 'community',
      description: nodeDescription.trim(),
      activeParticipants: 1,
      openNeed: nodeNeed.trim() || 'Articulación territorial y saberes locales'
    });
    setNodeName('');
    setNodeLocality('');
    setNodeDescription('');
    setNodeNeed('');
    setShowNodeForm(false);
  };

  const handleCreateSeed = (e: React.FormEvent) => {
    e.preventDefault();
    const count = Number(seedPackets);
    if (!seedSpecies.trim() || !seedVariety.trim() || !seedLocality.trim() || !Number.isFinite(count) || count <= 0) {
      setSeedError('Indicá especie, variedad, origen y cantidad positiva de sobres.');
      return;
    }
    setSeedError(null);
    onAddSeedLot({
      speciesName: seedSpecies.trim(),
      variety: seedVariety.trim(),
      bioregionId: bioregion.id,
      originLocality: seedLocality.trim(),
      harvestYear: 2026,
      germinationPct: 85,
      availablePackets: count,
      stewardName: seedSteward.trim() || 'Custodio local',
      adaptationNote: 'Cosechada y multiplicada en la bioregión.'
    });
    setSeedSpecies('');
    setSeedVariety('');
    setSeedLocality('');
    setSeedSteward('');
    setShowSeedForm(false);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const seats = Number(eventSeats);
    if (
      !eventTitle.trim() ||
      !eventDate.trim() ||
      !eventLocality.trim() ||
      !eventDescription.trim() ||
      !Number.isFinite(seats) ||
      seats <= 0
    ) {
      setEventError('Completá título, fecha y hora, localidad, descripción y cupos mayores a cero.');
      return;
    }
    setEventError(null);
    onAddEvent({
      title: eventTitle.trim(),
      dateLabel: eventDate.trim(),
      bioregionId: bioregion.id,
      locality: eventLocality.trim(),
      format: eventFormat,
      organizer: eventOrganizer.trim() || 'Nodo local de la red',
      seatsRemaining: Math.round(seats),
      description: eventDescription.trim()
    });
    setEventTitle('');
    setEventDate('');
    setEventLocality('');
    setEventOrganizer('');
    setEventSeats('15');
    setEventDescription('');
    setShowEventForm(false);
  };

  return (
    <section aria-labelledby="red-heading" className="space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#52584F]">
            Gobernanza territorial · Privacidad Ley 25.326 · Ubicación aproximada por defecto
          </p>
          <h2 id="red-heading" className="mt-1 font-display text-3xl font-semibold text-[#1C211C]">
            Red Territorial, Semillas Endógenas y Gobernanza
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4A5148]">
            Conectá nodos demostrativos, intercambiá semillas adaptadas a cada bioregión y articulá el Consejo Territorial sin exponer coordenadas exactas de hogares ni fincas privadas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNodeForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1F5C3F] px-4 py-2 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 hover:bg-[#174630]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showNodeForm ? 'Cerrar formulario' : 'Registrar nodo local'}
        </button>
      </div>

      {/* Add Node Form */}
      {showNodeForm && (
        <form
          onSubmit={handleCreateNode}
          className="rounded-xl border border-[#1F5C3F]/40 bg-[#FFFFFF] p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold text-[#1C211C]">
            Nuevo nodo en {bioregion.name}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="node-name" className="block text-xs font-medium text-[#353B34]">
                Nombre del proyecto o espacio
              </label>
              <input
                id="node-name"
                type="text"
                value={nodeName}
                onChange={(e) => setNodeName(e.target.value)}
                placeholder="Ej. Huerta Comunitaria Desamparados"
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="node-type" className="block text-xs font-medium text-[#353B34]">
                Tipo de nodo
              </label>
              <select
                id="node-type"
                value={nodeType}
                onChange={(e) => setNodeType(e.target.value as TerritorialNode['type'])}
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              >
                <option value="Barrio piloto">Barrio piloto</option>
                <option value="Escuela">Escuela</option>
                <option value="Finca">Finca</option>
                <option value="Vivero nativo">Vivero nativo</option>
                <option value="Facilitador">Facilitador</option>
              </select>
            </div>
            <div>
              <label htmlFor="node-loc" className="block text-xs font-medium text-[#353B34]">
                Localidad / Departamento (aproximada)
              </label>
              <input
                id="node-loc"
                type="text"
                value={nodeLocality}
                onChange={(e) => setNodeLocality(e.target.value)}
                placeholder="Ej. Rivadavia, San Juan"
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="node-desc" className="block text-xs font-medium text-[#353B34]">
                Práctica regenerativa principal
              </label>
              <input
                id="node-desc"
                type="text"
                value={nodeDescription}
                onChange={(e) => setNodeDescription(e.target.value)}
                placeholder="Ej. Compostaje vecinal y multiplicación de nativas"
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="node-need" className="block text-xs font-medium text-[#353B34]">
                Qué ofrece o necesita de la red
              </label>
              <input
                id="node-need"
                type="text"
                value={nodeNeed}
                onChange={(e) => setNodeNeed(e.target.value)}
                placeholder="Ej. Chipeado seco / plantines de jarilla"
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {nodeError && (
            <p className="text-xs font-medium text-[#B6493E]" role="alert">
              {nodeError}
            </p>
          )}

          <button
            type="submit"
            className="rounded-lg bg-[#1F5C3F] px-4 py-2 text-sm font-medium text-[#F7F5F0] hover:bg-[#174630]"
          >
            Publicar nodo con ubicación aproximada
          </button>
        </form>
      )}

      {/* Nodes Directory */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-[#1C211C]">
            Nodos activos en territorio ({filteredNodes.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'Barrio piloto', 'Escuela', 'Finca', 'Vivero nativo', 'Facilitador'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setNodeTypeFilter(t)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  nodeTypeFilter === t
                    ? 'bg-[#1F5C3F] text-[#F7F5F0]'
                    : 'bg-[#ECE8DF] text-[#4A5148] hover:text-[#1C211C]'
                }`}
              >
                {t === 'all' ? 'Todos' : t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredNodes.map((node) => {
            const bio = BIOREGIONS.find((b) => b.id === node.bioregionId);
            return (
              <article key={node.id} className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A6056]">
                  <span>{node.type}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {node.locality}
                  </span>
                </div>
                <h4 className="mt-1 font-display text-lg font-semibold text-[#1C211C]">
                  {node.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5148]">{node.description}</p>
                <div className="mt-3 border-t border-[#ECE8DF] pt-3 text-xs text-[#353B34]">
                  <p>
                    <span className="font-semibold text-[#1F5C3F]">Necesidad / Intercambio:</span>{' '}
                    {node.openNeed}
                  </p>
                  <p className="mt-1 flex items-center justify-between text-[11px] text-[#61685E]">
                    <span>
                      Ejes:{' '}
                      {node.focusDimensions
                        .map((c) => DIMENSIONS.find((d) => d.code === c)?.shortLabel ?? c)
                        .join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {node.activeParticipants} · {bio?.provinceOrRegion ?? ''}
                    </span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Community Mingas & Workshops Agenda */}
      <div className="space-y-5 border-t border-[#E2DDD2] pt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Agenda de Mingas, Talleres e Intercambios ({filteredEvents.length})
            </h3>
            <p className="mt-1 text-xs text-[#5A6056]">
              Aprendizaje práctico entre pares: jornadas de compostaje, biofiltros, bioconstrucción y multiplicación de semillas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEventForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F5C3F] px-3.5 py-2 text-xs font-medium text-[#1F5C3F] whitespace-nowrap shrink-0 hover:bg-[#1F5C3F] hover:text-[#F7F5F0]"
          >
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {showEventForm ? 'Cerrar convocatoria' : 'Convocar minga o taller'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['all', 'Minga presencial', 'Taller práctico', 'Encuentro abierto virtual'].map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setEventFormatFilter(fmt)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  eventFormatFilter === fmt
                    ? 'bg-[#1F5C3F] text-[#F7F5F0]'
                    : 'bg-[#ECE8DF] text-[#4A5148] hover:text-[#1C211C]'
                }`}
              >
                {fmt === 'all' ? 'Todos los formatos' : fmt}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBioEvents((v) => !v)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              onlyBioEvents
                ? 'border-[#1F5C3F] bg-[#1F5C3F]/10 text-[#1F5C3F]'
                : 'border-[#D8D2C5] bg-[#FFFFFF] text-[#4A5148]'
            }`}
          >
            {onlyBioEvents ? `Solo ${bioregion.provinceOrRegion}` : 'Todas las bioregiones'}
          </button>
        </div>

        {showEventForm && (
          <form
            onSubmit={handleCreateEvent}
            className="rounded-xl border border-[#1F5C3F]/40 bg-[#FFFFFF] p-5 space-y-4"
          >
            <h4 className="font-display text-base font-semibold text-[#1C211C]">
              Publicar convocatoria en {bioregion.name}
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="evt-title" className="block text-xs font-medium text-[#353B34]">
                  Título de la jornada
                </label>
                <input
                  id="evt-title"
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Ej. Minga de armado de huerta en altura"
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="evt-date" className="block text-xs font-medium text-[#353B34]">
                  Fecha y horario
                </label>
                <input
                  id="evt-date"
                  type="text"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  placeholder="Ej. Sábado 27 Dic · 09:00 h"
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="evt-format" className="block text-xs font-medium text-[#353B34]">
                  Modalidad
                </label>
                <select
                  id="evt-format"
                  value={eventFormat}
                  onChange={(e) => setEventFormat(e.target.value as CommunityEvent['format'])}
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                >
                  <option value="Minga presencial">Minga presencial</option>
                  <option value="Taller práctico">Taller práctico</option>
                  <option value="Encuentro abierto virtual">Encuentro abierto virtual</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="evt-loc" className="block text-xs font-medium text-[#353B34]">
                  Localidad aproximada o enlace
                </label>
                <input
                  id="evt-loc"
                  type="text"
                  value={eventLocality}
                  onChange={(e) => setEventLocality(e.target.value)}
                  placeholder="Ej. Pocito, San Juan"
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="evt-org" className="block text-xs font-medium text-[#353B34]">
                  Espacio convocante
                </label>
                <input
                  id="evt-org"
                  type="text"
                  value={eventOrganizer}
                  onChange={(e) => setEventOrganizer(e.target.value)}
                  placeholder="Ej. Cooperativa Monte Vivo"
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="evt-seats" className="block text-xs font-medium text-[#353B34]">
                  Cupos disponibles
                </label>
                <input
                  id="evt-seats"
                  type="number"
                  min={1}
                  value={eventSeats}
                  onChange={(e) => setEventSeats(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="evt-desc" className="block text-xs font-medium text-[#353B34]">
                Qué vamos a practicar y qué traer
              </label>
              <input
                id="evt-desc"
                type="text"
                value={eventDescription}
                onChange={(e) => setEventDescription(e.target.value)}
                placeholder="Ej. Armado de canteros con mulching y goteo; traer guantes y sombrero."
                className="mt-1 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>

            {eventError && (
              <p className="text-xs font-medium text-[#B6493E]" role="alert">
                {eventError}
              </p>
            )}

            <button
              type="submit"
              className="rounded-lg bg-[#1F5C3F] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#174630]"
            >
              Publicar convocatoria
            </button>
          </form>
        )}

        {filteredEvents.length === 0 ? (
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-6 text-center text-xs text-[#4A5148]">
            No hay convocatorias para ese filtro todavía. Probá viendo todas las bioregiones o convocando una minga local.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {filteredEvents.map((ev) => {
              const noSeatsLeft = ev.seatsRemaining <= 0 && !ev.rsvped;
              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] p-5"
                >
                  <div>
                    <p className="text-xs text-[#5A6056]">
                      {ev.format} · {ev.locality}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#1F5C3F]">
                      {ev.dateLabel}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-semibold text-[#1C211C]">
                      {ev.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5148]">{ev.description}</p>
                    <p className="mt-2 text-[11px] text-[#61685E]">Convoca: {ev.organizer}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ECE8DF] pt-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1C211C]">
                      {ev.seatsRemaining} cupos
                    </span>
                    <button
                      type="button"
                      disabled={noSeatsLeft}
                      onClick={() => onToggleEventRsvp(ev.id)}
                      aria-pressed={ev.rsvped}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        ev.rsvped
                          ? 'border border-[#7A5230] bg-[#7A5230]/10 text-[#7A5230] hover:bg-[#7A5230] hover:text-[#F7F5F0]'
                          : 'bg-[#1F5C3F] text-[#F7F5F0] hover:bg-[#174630] disabled:cursor-not-allowed disabled:opacity-40'
                      }`}
                    >
                      {ev.rsvped ? 'Cancelar inscripción' : noSeatsLeft ? 'Sin cupos' : 'Inscribirme'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Endogenous Seed Bank */}
      <div className="grid grid-cols-1 gap-8 border-t border-[#E2DDD2] pt-8 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-xl border border-[#E2DDD2] bg-[#FFFFFF] lg:col-span-4">
          <div className="aspect-[4/3] w-full bg-[#E5E0D5]">
            <img
              src="/src/assets/images/node_community_seeds_1796510696225.jpg"
              alt="Mesa comunitaria de semillas nativas y criollas rotuladas"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-5">
            <h3 className="font-display text-xl font-semibold text-[#1C211C]">
              Banco de Semillas Endógenas
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5148]">
              Trazabilidad abierta de variedades criollas y nativas adaptadas a sequía, radiación solar y suelos salinos. Principio de reparto justo: sin patentes ni cercos.
            </p>
            <button
              type="button"
              onClick={() => setShowSeedForm((v) => !v)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#1F5C3F] px-3.5 py-2 text-xs font-medium text-[#1F5C3F] hover:bg-[#1F5C3F] hover:text-[#F7F5F0]"
            >
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              {showSeedForm ? 'Ocultar formulario' : 'Aportar lote de semillas'}
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-8">
          {showSeedForm && (
            <form
              onSubmit={handleCreateSeed}
              className="rounded-xl border border-[#1F5C3F]/40 bg-[#FFFFFF] p-5 space-y-3"
            >
              <h4 className="font-display text-base font-semibold text-[#1C211C]">
                Registrar nuevo lote en el banco
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  aria-label="Especie"
                  placeholder="Especie (ej. Zapallo anco criollo)"
                  value={seedSpecies}
                  onChange={(e) => setSeedSpecies(e.target.value)}
                  className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  aria-label="Variedad o ecotipo"
                  placeholder="Variedad / Ecotipo"
                  value={seedVariety}
                  onChange={(e) => setSeedVariety(e.target.value)}
                  className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  aria-label="Localidad de cosecha"
                  placeholder="Localidad de origen"
                  value={seedLocality}
                  onChange={(e) => setSeedLocality(e.target.value)}
                  className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    aria-label="Sobres disponibles"
                    min={1}
                    value={seedPackets}
                    onChange={(e) => setSeedPackets(e.target.value)}
                    className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 font-mono text-sm"
                  />
                  <input
                    type="text"
                    aria-label="Custodio"
                    placeholder="Custodio"
                    value={seedSteward}
                    onChange={(e) => setSeedSteward(e.target.value)}
                    className="rounded-lg border border-[#D8D2C5] bg-[#FAF8F4] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              {seedError && (
                <p className="text-xs font-medium text-[#B6493E]" role="alert">
                  {seedError}
                </p>
              )}
              <button
                type="submit"
                className="rounded-lg bg-[#1F5C3F] px-4 py-2 text-xs font-medium text-[#F7F5F0]"
              >
                Sumar lote al intercambio
              </button>
            </form>
          )}

          <div className="divide-y divide-[#E2DDD2] rounded-xl border border-[#E2DDD2] bg-[#FFFFFF]">
            {seedLots.map((lot) => (
              <div
                key={lot.id}
                className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs text-[#5A6056]">
                    {lot.originLocality} · Cosecha {lot.harvestYear} · Germinación{' '}
                    <span className="font-mono tabular-nums">{lot.germinationPct}%</span>
                  </p>
                  <h4 className="mt-0.5 text-base font-semibold text-[#1C211C]">
                    {lot.speciesName} — {lot.variety}
                  </h4>
                  <p className="mt-1 text-xs text-[#4A5148]">
                    {lot.adaptationNote} · Custodia: {lot.stewardName}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#1C211C]">
                    {lot.availablePackets} sobres
                  </span>
                  <button
                    type="button"
                    disabled={lot.availablePackets <= 0}
                    onClick={() => onRequestSeedPacket(lot.id)}
                    className="rounded-lg border border-[#1F5C3F] px-3 py-1.5 text-xs font-medium text-[#1F5C3F] whitespace-nowrap hover:bg-[#1F5C3F] hover:text-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {lot.availablePackets > 0 ? 'Solicitar sobre' : 'Agotado'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Governance & Open-Source Spec Footer */}
          <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1F5C3F]">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Especificación de Gobernanza y Arquitectura (Permacultur-ar-)
            </div>
            <div className="mt-3 grid grid-cols-1 gap-4 text-xs text-[#4A5148] sm:grid-cols-3">
              <div>
                <p className="font-semibold text-[#1C211C]">3 Éticas como Filtros</p>
                <p className="mt-1">
                  Cuidar la Tierra, Cuidar las Personas y Reparto Justo: el acceso esencial (agua, compost, seguridad) nunca va detrás de muro de pago.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1C211C]">Privacidad por Diseño</p>
                <p className="mt-1">
                  Doble nivel geográfico (ubicación exacta privada para el usuario vs referencia pública aproximada) y cumplimiento Ley 25.326.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1C211C]">Subsidiariedad Territorial</p>
                <p className="mt-1">
                  Núcleo común abierto + Consejo Territorial San Juan → Cuyo → Nodos Provinciales autónomos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
