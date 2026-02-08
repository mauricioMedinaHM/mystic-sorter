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
                <Particles
                    className="absolute inset-0 z-0"
                    quantity={100}
                    color="#ffffff"
                    staticity={50}
                />

                <div className="relative z-10 container mx-auto px-4 py-12">
                    <div className="text-center mb-12">
                        <h1 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-600">
                            The Mystic Sorter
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
                                    className="p-6"
                                >
                                    {editingHouse === house.id ? (
                                        <div className="space-y-3">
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
                                            className="cursor-pointer"
                                            onClick={() => {
                                                setEditingHouse(house.id);
                                                setHouseNameInput(house.name);
                                            }}
                                        >
                                            <div
                                                className="w-12 h-12 rounded-full mx-auto mb-3"
                                                style={{
                                                    background: `linear-gradient(135deg, ${house.color}, ${house.secondaryColor})`,
                                                }}
                                            />
                                            <h3
                                                className="text-xl font-semibold text-center"
                                                style={{ color: house.color }}
                                            >
                                                {house.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 text-center mt-2">
                                                Click para editar
                                            </p>
                                        </div>
                                    )}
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
                        The Mystic Sorter
                    </h1>
                    <p className="text-2xl text-gray-400">
                        Participantes restantes:{" "}
                        <span className="text-white font-bold">
                            {state.unassignedParticipants.length}
                        </span>
                    </p>
                    <button
                        onClick={() => setState((prev) => ({ ...prev, showSetup: true }))}
                        className="mt-4 text-sm text-gray-500 hover:text-gray-300 underline"
                    >
                        Volver a configuración
                    </button>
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
                                        className="absolute inset-0 rounded-2xl"
                                        style={{
                                            background: `linear-gradient(135deg, ${house.color}, ${house.secondaryColor})`,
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
                                        <div className="w-full h-full flex items-center justify-center">
                                            <h2 className="text-4xl font-bold text-white text-center px-6">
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
                                    background: `linear-gradient(135deg, ${state.selectedHouse.color}, ${state.selectedHouse.secondaryColor})`,
                                    boxShadow: `0 0 80px ${state.selectedHouse.color}`,
                                }}
                                initial={{ scale: 0, rotate: 180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: -180 }}
                                transition={{ type: "spring", duration: 0.8 }}
                            >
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
                                        <h2 className="text-4xl font-bold text-white text-center mb-6">
                                            {state.selectedHouse.name}
                                        </h2>
                                        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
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
                            className="p-6"
                        >
                            <div
                                className="w-16 h-16 rounded-full mx-auto mb-4"
                                style={{
                                    background: `linear-gradient(135deg, ${house.color}, ${house.secondaryColor})`,
                                    boxShadow: `0 0 20px ${house.color}60`,
                                }}
                            />
                            <h3
                                className="text-2xl font-bold text-center mb-4"
                                style={{ color: house.color }}
                            >
                                {house.name}
                            </h3>
                            <div className="text-center text-sm text-gray-400 mb-4">
                                {house.participants.length}/{MAX_PARTICIPANTS} participantes
                            </div>
                            <div className="space-y-2 min-h-[200px]">
                                {house.participants.length === 0 ? (
                                    <p className="text-gray-500 text-center text-sm">
                                        Esperando miembros...
                                    </p>
                                ) : (
                                    house.participants.map((participant, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm flex justify-between items-center"
                                        >
                                            <span>{participant}</span>
                                            <button
                                                onClick={() => removeFromHouse(house.id, participant)}
                                                className="text-red-500 hover:text-red-400 text-xs"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                            {house.participants.length >= MAX_PARTICIPANTS && (
                                <div className="mt-4 text-center text-xs text-green-400 font-semibold">
                                    ✓ Casa Completa
                                </div>
                            )}
                        </MagicCard>
                    ))}
                </div>
            </div>
        </div>
    );
}
