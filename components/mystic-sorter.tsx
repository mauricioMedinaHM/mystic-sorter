"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "@/components/ui/particles";
import ShimmerButton from "@/components/ui/shimmer-button";
import { MagicCard } from "@/components/ui/magic-card";
import BorderBeam from "@/components/ui/border-beam";

// Types
interface House {
    id: number;
    name: string;
    color: string;
    secondaryColor: string;
    participants: string[];
}

interface AppState {
    houses: House[];
    unassignedParticipants: string[];
    isSelecting: boolean;
    selectedHouse: House | null;
    selectedParticipant: string | null;
    showSetup: boolean;
}

// Image mapping for houses based on color
const HOUSE_IMAGES: Record<string, string> = {
    "#DC2626": "/img_casas/rojo.jpeg",      // Casa del Fuego - Rojo
    "#1E40AF": "/img_casas/azul.jpeg",      // Casa del Agua - Azul
    "#CA8A04": "/img_casas/amarillo.jpeg",  // Casa de la Tierra - Amarillo
    "#059669": "/img_casas/verde.jpeg",     // Casa del Aire - Verde
};

// Default houses configuration
const DEFAULT_HOUSES: House[] = [
    {
        id: 1,
        name: "Casa del Fuego",
        color: "#DC2626",
        secondaryColor: "#F59E0B",
        participants: [],
    },
    {
        id: 2,
        name: "Casa del Agua",
        color: "#1E40AF",
        secondaryColor: "#94A3B8",
        participants: [],
    },
    {
        id: 3,
        name: "Casa de la Tierra",
        color: "#CA8A04",
        secondaryColor: "#0A0A0A",
        participants: [],
    },
    {
        id: 4,
        name: "Casa del Aire",
        color: "#059669",
        secondaryColor: "#92400E",
        participants: [],
    },
];

const STORAGE_KEY = "mystic-sorter-data";
const MAX_PARTICIPANTS = 6;
const MIN_PARTICIPANTS = 5;

export default function MysticSorter() {
    const [state, setState] = useState<AppState>({
        houses: DEFAULT_HOUSES,
        unassignedParticipants: [],
        isSelecting: false,
        selectedHouse: null,
        selectedParticipant: null,
        showSetup: true,
    });

    const [newParticipant, setNewParticipant] = useState("");
    const [editingHouse, setEditingHouse] = useState<number | null>(null);
    const [houseNameInput, setHouseNameInput] = useState("");
    const [showHousesModal, setShowHousesModal] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setState((prev) => ({
                    ...prev,
                    houses: parsed.houses || DEFAULT_HOUSES,
                    unassignedParticipants: parsed.unassignedParticipants || [],
                    showSetup: parsed.unassignedParticipants?.length === 0,
                }));
            } catch (e) {
                console.error("Error loading saved data:", e);
            }
        }
    }, []);

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                houses: state.houses,
                unassignedParticipants: state.unassignedParticipants,
            })
        );
    }, [state.houses, state.unassignedParticipants]);

    const addParticipant = () => {
        if (newParticipant.trim()) {
            setState((prev) => ({
                ...prev,
                unassignedParticipants: [
                    ...prev.unassignedParticipants,
                    newParticipant.trim(),
                ],
            }));
            setNewParticipant("");
        }
    };

    const removeParticipant = (participant: string) => {
        setState((prev) => ({
            ...prev,
            unassignedParticipants: prev.unassignedParticipants.filter(
                (p) => p !== participant
            ),
        }));
    };

    const removeFromHouse = (houseId: number, participant: string) => {
        setState((prev) => ({
            ...prev,
            houses: prev.houses.map((h) =>
                h.id === houseId
                    ? { ...h, participants: h.participants.filter((p) => p !== participant) }
                    : h
            ),
            unassignedParticipants: [...prev.unassignedParticipants, participant],
        }));
    };

    const updateHouseName = (houseId: number, newName: string) => {
        setState((prev) => ({
            ...prev,
            houses: prev.houses.map((h) =>
                h.id === houseId ? { ...h, name: newName } : h
            ),
        }));
        setEditingHouse(null);
        setHouseNameInput("");
    };

    const resetAll = () => {
        if (confirm("¿Estás seguro de que quieres reiniciar todo?")) {
            setState({
                houses: DEFAULT_HOUSES,
                unassignedParticipants: [],
                isSelecting: false,
                selectedHouse: null,
                selectedParticipant: null,
                showSetup: true,
            });
            localStorage.removeItem(STORAGE_KEY);
        }
    };

    const invokeDestiny = async () => {
        if (state.unassignedParticipants.length === 0) return;

        // Get available houses (not full)
        const availableHouses = state.houses.filter(
            (h) => h.participants.length < MAX_PARTICIPANTS
        );

        if (availableHouses.length === 0) {
            alert("¡Todas las casas están llenas!");
            return;
        }

        // Select random participant and house
        const randomParticipant =
            state.unassignedParticipants[
            Math.floor(Math.random() * state.unassignedParticipants.length)
            ];
        const randomHouse =
            availableHouses[Math.floor(Math.random() * availableHouses.length)];

        setState((prev) => ({
            ...prev,
            isSelecting: true,
            selectedHouse: null,
            selectedParticipant: null,
        }));

        // Wait for animation to complete
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Reveal the selection
        setState((prev) => ({
            ...prev,
            selectedHouse: randomHouse,
            selectedParticipant: randomParticipant,
        }));

        // Wait for reveal animation
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Update state
        setState((prev) => ({
            ...prev,
            houses: prev.houses.map((h) =>
                h.id === randomHouse.id
                    ? { ...h, participants: [...h.participants, randomParticipant] }
                    : h
            ),
            unassignedParticipants: prev.unassignedParticipants.filter(
                (p) => p !== randomParticipant
            ),
            isSelecting: false,
            selectedHouse: null,
            selectedParticipant: null,
        }));
    };

    const startSelection = () => {
        if (state.unassignedParticipants.length === 0) {
            alert("¡Agrega participantes primero!");
            return;
        }
        setState((prev) => ({ ...prev, showSetup: false }));
    };

    if (state.showSetup) {
        return (
            <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{
                        backgroundImage: `url(/img_casas/img_fondo_1.jpeg)`,
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

                <Particles
                    className="absolute inset-0 z-0"
                    quantity={100}
                    color="#ffffff"
                    staticity={50}
                />

                <div className="relative z-10 container mx-auto px-4 py-12">
                    <div className="text-center mb-12">
                        <h1 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-600">
                            EL ESPÍRITU SANTO SELECCIONADOR
                        </h1>
                        <p className="text-xl text-gray-400 font-['Uncial_Antiqua']">
                            Configura las Casas y los Participantes
                        </p>
                    </div>

                    {/* House Names Configuration */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-semibold mb-6 text-center">
                            Nombres de las Casas
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {state.houses.map((house) => (
                                <MagicCard
                                    key={house.id}
                                    gradientColor={house.color}
                                    className="p-0 overflow-hidden relative h-[350px]"
                                >
                                    {/* Background Image - showing full image */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-top"
                                        style={{
                                            backgroundImage: `url(${HOUSE_IMAGES[house.color]})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center top',
                                        }}
                                    />

                                    {/* Gradient Overlay - lighter at top to show image */}
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            background: `linear-gradient(to bottom, ${house.color}00 0%, ${house.color}66 60%, ${house.color}DD 100%)`,
                                        }}
                                    />

                                    {/* Content */}
                                    <div className="relative z-10 h-full flex flex-col justify-end p-6">
                                        {editingHouse === house.id ? (
                                            <div className="space-y-3 bg-black/70 backdrop-blur-md p-4 rounded-lg">
                                                <input
                                                    type="text"
                                                    value={houseNameInput}
                                                    onChange={(e) => setHouseNameInput(e.target.value)}
                                                    className="w-full bg-black/50 border border-white/20 rounded px-3 py-2 text-white"
                                                    autoFocus
                                                    onKeyPress={(e) => {
                                                        if (e.key === "Enter") {
                                                            updateHouseName(house.id, houseNameInput);
                                                        }
                                                    }}
                                                />
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => updateHouseName(house.id, houseNameInput)}
                                                        className="flex-1 bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                                                    >
                                                        Guardar
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setEditingHouse(null);
                                                            setHouseNameInput("");
                                                        }}
                                                        className="flex-1 bg-gray-600 hover:bg-gray-700 px-3 py-1 rounded text-sm"
                                                    >
                                                        Cancelar
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div
                                                className="cursor-pointer bg-black/60 backdrop-blur-md p-4 rounded-lg border border-white/30 hover:bg-black/70 transition-all"
                                                onClick={() => {
                                                    setEditingHouse(house.id);
                                                    setHouseNameInput(house.name);
                                                }}
                                            >
                                                <h3
                                                    className="text-2xl font-bold text-center text-white drop-shadow-lg"
                                                >
                                                    {house.name}
                                                </h3>
                                                <p className="text-xs text-gray-300 text-center mt-2">
                                                    Click para editar
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </MagicCard>
                            ))}
                        </div>
                    </div>

                    {/* Participants Configuration */}
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-3xl font-semibold mb-6 text-center">
                            Participantes
                        </h2>

                        <div className="mb-6 flex gap-3">
                            <input
                                type="text"
                                value={newParticipant}
                                onChange={(e) => setNewParticipant(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") addParticipant();
                                }}
                                placeholder="Nombre del participante..."
                                className="flex-1 bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500"
                            />
                            <button
                                onClick={addParticipant}
                                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-6 py-3 rounded-lg font-semibold"
                            >
                                Agregar
                            </button>
                        </div>

                        <div className="bg-black/30 border border-white/10 rounded-lg p-6 min-h-[200px]">
                            {state.unassignedParticipants.length === 0 ? (
                                <p className="text-gray-500 text-center">
                                    No hay participantes aún...
                                </p>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">
                                    {state.unassignedParticipants.map((participant, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex justify-between items-center"
                                        >
                                            <span>{participant}</span>
                                            <button
                                                onClick={() => removeParticipant(participant)}
                                                className="text-red-500 hover:text-red-400 ml-2"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-8 flex gap-4 justify-center">
                            <ShimmerButton
                                onClick={startSelection}
                                shimmerColor="#ffffff"
                                background="linear-gradient(135deg, #8B5CF6, #3B82F6)"
                                className="px-8 py-4 text-lg font-bold"
                            >
                                Comenzar Selección
                            </ShimmerButton>

                            <button
                                onClick={resetAll}
                                className="px-8 py-4 bg-red-600/20 border border-red-600/50 hover:bg-red-600/30 rounded-full text-red-400 font-semibold"
                            >
                                Reiniciar Todo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-15"
                style={{
                    backgroundImage: `url(/img_casas/img_fondo_2.jpeg)`,
                }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />

            <Particles
                className="absolute inset-0 z-0"
                quantity={100}
                color="#ffffff"
                staticity={50}
            />

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-600">
                        EL ESPÍRITU SANTO SELECCIONADOR
                    </h1>
                    <p className="text-2xl text-gray-400">
                        Participantes restantes:{" "}
                        <span className="text-white font-bold">
                            {state.unassignedParticipants.length}
                        </span>
                    </p>
                    <div className="flex gap-4 items-center justify-center mt-4">
                        <button
                            onClick={() => setState((prev) => ({ ...prev, showSetup: true }))}
                            className="text-sm text-gray-500 hover:text-gray-300 underline"
                        >
                            Volver a configuración
                        </button>
                        <button
                            onClick={() => setShowHousesModal(true)}
                            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-full text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all"
                        >
                            🔍 Ver Casas en Grande
                        </button>
                    </div>
                </div>

                {/* Ritual Area */}
                <div className="mb-12 flex flex-col items-center justify-center min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {!state.isSelecting && !state.selectedHouse && (
                            <motion.div
                                key="button"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                            >
                                <ShimmerButton
                                    onClick={invokeDestiny}
                                    shimmerColor="#FFD700"
                                    background="linear-gradient(135deg, #DC2626, #F59E0B)"
                                    className="px-12 py-6 text-2xl font-bold"
                                    disabled={state.unassignedParticipants.length === 0}
                                >
                                    ⚡ Invocar Destino ⚡
                                </ShimmerButton>
                            </motion.div>
                        )}

                        {state.isSelecting && !state.selectedHouse && (
                            <motion.div
                                key="cards"
                                className="relative w-[300px] h-[400px]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                {state.houses.map((house, index) => (
                                    <motion.div
                                        key={house.id}
                                        className="absolute inset-0 rounded-2xl overflow-hidden"
                                        style={{
                                            boxShadow: `0 0 40px ${house.color}80`,
                                        }}
                                        initial={{ x: 0, y: 0, rotate: 0, scale: 1 }}
                                        animate={{
                                            x: [0, -100, 100, -50, 50, 0],
                                            y: [0, -50, 50, -30, 30, 0],
                                            rotate: [0, -15, 15, -10, 10, 0],
                                            scale: [1, 1.1, 0.9, 1.05, 0.95, 1],
                                            zIndex: [index, 4, 3, 2, 1, index],
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: 5,
                                            ease: "easeInOut",
                                            delay: index * 0.1,
                                        }}
                                    >
                                        {/* Background Image */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center"
                                            style={{
                                                backgroundImage: `url(${HOUSE_IMAGES[house.color]})`,
                                            }}
                                        />

                                        {/* Gradient Overlay */}
                                        <div
                                            className="absolute inset-0"
                                            style={{
                                                background: `linear-gradient(135deg, ${house.color}66, ${house.secondaryColor}99)`,
                                            }}
                                        />

                                        {/* House Name */}
                                        <div className="relative z-10 w-full h-full flex items-center justify-center">
                                            <h2 className="text-4xl font-bold text-white text-center px-6 drop-shadow-2xl">
                                                {house.name}
                                            </h2>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}

                        {state.selectedHouse && state.selectedParticipant && (
                            <motion.div
                                key="reveal"
                                className="relative w-[350px] h-[450px] rounded-2xl overflow-hidden"
                                style={{
                                    boxShadow: `0 0 80px ${state.selectedHouse.color}`,
                                }}
                                initial={{ scale: 0, rotate: 180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: -180 }}
                                transition={{ type: "spring", duration: 0.8 }}
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${HOUSE_IMAGES[state.selectedHouse.color]})`,
                                    }}
                                />

                                {/* Gradient Overlay */}
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background: `linear-gradient(to bottom, ${state.selectedHouse.color}33 0%, ${state.selectedHouse.color}DD 100%)`,
                                    }}
                                />

                                <BorderBeam
                                    size={300}
                                    duration={3}
                                    colorFrom={state.selectedHouse.color}
                                    colorTo={state.selectedHouse.secondaryColor}
                                />
                                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <h2 className="text-4xl font-bold text-white text-center mb-6 drop-shadow-2xl">
                                            {state.selectedHouse.name}
                                        </h2>
                                        <div className="bg-black/50 backdrop-blur-md rounded-xl p-6 border-2 border-white/30">
                                            <p className="text-2xl text-white text-center font-semibold">
                                                {state.selectedParticipant}
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Houses Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {state.houses.map((house) => (
                        <MagicCard
                            key={house.id}
                            gradientColor={house.color}
                            className="p-0 overflow-hidden relative min-h-[500px]"
                        >
                            {/* Background Image - occupying entire card */}
                            <div
                                className="absolute inset-0 w-full h-full"
                                style={{
                                    backgroundImage: `url(${HOUSE_IMAGES[house.color]})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat',
                                }}
                            />

                            {/* Gradient Overlay */}
                            <div
                                className="absolute inset-0 w-full h-full"
                                style={{
                                    background: `linear-gradient(to bottom, ${house.color}00 0%, ${house.color}66 60%, ${house.color}DD 100%)`,
                                }}
                            />

                            {/* Content */}
                            <div className="relative z-10 p-6 h-full flex flex-col">
                                <h3
                                    className="text-2xl font-bold text-center mb-4 text-white drop-shadow-lg"
                                >
                                    {house.name}
                                </h3>
                                <div className="text-center text-sm text-gray-200 mb-4 bg-black/40 backdrop-blur-sm rounded-lg py-2">
                                    {house.participants.length}/{MAX_PARTICIPANTS} participantes
                                </div>
                                <div className="space-y-2 flex-1">
                                    {house.participants.length === 0 ? (
                                        <p className="text-gray-300 text-center text-sm bg-black/30 backdrop-blur-sm rounded-lg py-4">
                                            Esperando miembros...
                                        </p>
                                    ) : (
                                        house.participants.map((participant, idx) => (
                                            <div
                                                key={idx}
                                                className="bg-black/50 backdrop-blur-md border border-white/20 rounded-lg px-3 py-2 text-sm flex justify-between items-center"
                                            >
                                                <span className="text-white font-medium">{participant}</span>
                                                <button
                                                    onClick={() => removeFromHouse(house.id, participant)}
                                                    className="text-red-400 hover:text-red-300 text-xs font-bold"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                                {house.participants.length >= MAX_PARTICIPANTS && (
                                    <div className="mt-4 text-center text-xs text-green-300 font-semibold bg-green-900/40 backdrop-blur-sm rounded-lg py-2">
                                        ✓ Casa Completa
                                    </div>
                                )}
                            </div>
                        </MagicCard>
                    ))}
                </div>
            </div>

            {/* Houses Modal */}
            <AnimatePresence>
                {showHousesModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setShowHousesModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-gray-900 to-black rounded-2xl border-2 border-white/20 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setShowHousesModal(false)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-red-600/80 hover:bg-red-600 rounded-full text-white font-bold text-xl transition-all shadow-lg"
                            >
                                ✕
                            </button>

                            {/* Modal Content */}
                            <div className="p-8">
                                <h2 className="text-4xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-600">
                                    Las Casas Místicas
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {state.houses.map((house) => (
                                        <div
                                            key={house.id}
                                            className="relative rounded-2xl overflow-hidden border-2 shadow-2xl"
                                            style={{
                                                borderColor: house.color,
                                                boxShadow: `0 0 30px ${house.color}60`,
                                            }}
                                        >
                                            {/* Background Image */}
                                            <div
                                                className="absolute inset-0 bg-cover bg-center"
                                                style={{
                                                    backgroundImage: `url(${HOUSE_IMAGES[house.color]})`,
                                                }}
                                            />

                                            {/* Gradient Overlay */}
                                            <div
                                                className="absolute inset-0"
                                                style={{
                                                    background: `linear-gradient(to bottom, ${house.color}00 0%, ${house.color}88 40%, ${house.color}EE 100%)`,
                                                }}
                                            />

                                            {/* Content */}
                                            <div className="relative z-10 p-8 min-h-[500px] flex flex-col">
                                                <div className="flex-1">
                                                    <h3
                                                        className="text-4xl font-bold text-center mb-6 text-white drop-shadow-2xl"
                                                    >
                                                        {house.name}
                                                    </h3>

                                                    <div className="text-center text-lg text-white mb-6 bg-black/50 backdrop-blur-md rounded-lg py-3 px-4">
                                                        <span className="font-bold">{house.participants.length}</span> / {MAX_PARTICIPANTS} Miembros
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    {house.participants.length === 0 ? (
                                                        <div className="text-center text-white text-lg bg-black/40 backdrop-blur-sm rounded-lg py-8">
                                                            Esperando miembros...
                                                        </div>
                                                    ) : (
                                                        house.participants.map((participant, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="bg-black/60 backdrop-blur-md border-2 border-white/30 rounded-xl px-6 py-4 text-lg text-white font-semibold shadow-lg"
                                                            >
                                                                <span className="text-2xl mr-3">✨</span>
                                                                {participant}
                                                            </div>
                                                        ))
                                                    )}

                                                    {house.participants.length >= MAX_PARTICIPANTS && (
                                                        <div className="mt-4 text-center text-lg text-green-300 font-bold bg-green-900/60 backdrop-blur-sm rounded-lg py-3">
                                                            ✓ Casa Completa
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
