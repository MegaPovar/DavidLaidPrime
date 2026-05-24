import { WorkoutTemplate } from "../types";

export const workoutTemplates: WorkoutTemplate[] = [
  {
    id: "upper-a",
    name: "Верх A",
    description: "Грудь + спина + руки",
    exercises: [
      { id: "bench-press", name: "Жим штанги лёжа", primaryMuscles: ["грудь"], secondaryMuscles: ["трицепс", "передняя дельта"], targetSets: 3, minReps: 6, maxReps: 10, targetRirMin: 1, targetRirMax: 2 },
      { id: "lat-pulldown", name: "Тяга верхнего блока к груди", primaryMuscles: ["спина"], secondaryMuscles: ["бицепс"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "pec-deck", name: "Бабочка / Pec Deck", primaryMuscles: ["грудь"], secondaryMuscles: [], targetSets: 3, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "machine-row", name: "Горизонтальная тяга в тренажёре", primaryMuscles: ["спина"], secondaryMuscles: ["бицепс"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "lateral-raise", name: "Разведения гантелей в стороны", primaryMuscles: ["средняя дельта"], secondaryMuscles: [], targetSets: 3, minReps: 12, maxReps: 20, targetRirMin: 0, targetRirMax: 1 },
      { id: "triceps-pushdown", name: "Разгибание рук на блоке на трицепс", primaryMuscles: ["трицепс"], secondaryMuscles: [], targetSets: 2, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "ez-curl", name: "Сгибание рук с EZ-грифом / гантелями", primaryMuscles: ["бицепс"], secondaryMuscles: [], targetSets: 2, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
    ],
  },
  {
    id: "lower-shoulders",
    name: "Низ + плечи",
    description: "Ноги, плечи, икры, пресс",
    exercises: [
      { id: "leg-press", name: "Жим ногами", primaryMuscles: ["квадрицепс"], secondaryMuscles: ["ягодицы"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "romanian-deadlift", name: "Румынская тяга с гантелями / штангой", primaryMuscles: ["бицепс бедра"], secondaryMuscles: ["ягодицы", "разгибатели спины"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "seated-leg-curl", name: "Сгибание голени сидя", primaryMuscles: ["бицепс бедра"], secondaryMuscles: [], targetSets: 3, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "leg-extension", name: "Разгибание ног в тренажёре", primaryMuscles: ["квадрицепс"], secondaryMuscles: [], targetSets: 2, minReps: 12, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "shoulder-press", name: "Жим гантелей сидя / жим в тренажёре на плечи", primaryMuscles: ["плечи"], secondaryMuscles: ["трицепс"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "machine-lateral-raise", name: "Разведения в стороны в тренажёре / гантелями", primaryMuscles: ["средняя дельта"], secondaryMuscles: [], targetSets: 2, minReps: 12, maxReps: 20, targetRirMin: 0, targetRirMax: 1 },
      { id: "calf-raise", name: "Икры стоя или сидя", primaryMuscles: ["икры"], secondaryMuscles: [], targetSets: 3, minReps: 10, maxReps: 20, targetRirMin: 0, targetRirMax: 1 },
      { id: "abs", name: "Пресс: скручивания / подъём ног", primaryMuscles: ["пресс"], secondaryMuscles: [], targetSets: 2, minReps: 12, maxReps: 20, targetRirMin: 1, targetRirMax: 2 },
    ],
  },
  {
    id: "upper-b-leg-finisher",
    name: "Верх B + ноги добивка",
    description: "Верх тела и лёгкий добор ног",
    exercises: [
      { id: "incline-db-press", name: "Жим гантелей на наклонной / тренажёр на грудь", primaryMuscles: ["грудь"], secondaryMuscles: ["трицепс", "передняя дельта"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "close-row", name: "Тяга горизонтального блока узким/нейтральным хватом", primaryMuscles: ["спина"], secondaryMuscles: ["бицепс"], targetSets: 3, minReps: 8, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "cable-fly", name: "Кроссовер / сведение рук в блоках", primaryMuscles: ["грудь"], secondaryMuscles: [], targetSets: 2, minReps: 12, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "alt-lat-pulldown", name: "Тяга верхнего блока другим хватом", primaryMuscles: ["спина"], secondaryMuscles: ["бицепс"], targetSets: 2, minReps: 10, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "hack-squat", name: "Гакк-присед / Смит / лёгкий жим ногами", primaryMuscles: ["квадрицепс"], secondaryMuscles: ["ягодицы"], targetSets: 2, minReps: 10, maxReps: 12, targetRirMin: 1, targetRirMax: 2 },
      { id: "lying-leg-curl", name: "Сгибание голени лёжа", primaryMuscles: ["бицепс бедра"], secondaryMuscles: [], targetSets: 2, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "hammer-curl", name: "Молотковые сгибания на бицепс", primaryMuscles: ["бицепс"], secondaryMuscles: ["предплечье"], targetSets: 2, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "french-press", name: "Французский жим / разгибание из-за головы на блоке", primaryMuscles: ["трицепс"], secondaryMuscles: [], targetSets: 2, minReps: 10, maxReps: 15, targetRirMin: 0, targetRirMax: 1 },
      { id: "reverse-pec-deck", name: "Задняя дельта: обратная бабочка", primaryMuscles: ["задняя дельта"], secondaryMuscles: [], targetSets: 2, minReps: 12, maxReps: 20, targetRirMin: 0, targetRirMax: 1 },
    ],
  },
];
