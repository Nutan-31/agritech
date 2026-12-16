/**
 * AGRITECH - AGRICULTURAL DATA
 * Contains soil-crop mapping and recommendations
 */

const agriData = {
    alluvial: {
        crops: ['Rice', 'Wheat', 'Sugarcane', 'Jute', 'Maize'],
        recommendations: {
            'Rice': {
                fertilizer: 'NPK (4:2:1) + Zinc Supplement',
                quantity: '100-120 kg N/ha',
                water: 'Maintain Standing Water (2-5cm)',
                pest: 'Stem Borer Larvae',
                pesticide: 'Cartap Hydrochloride 4G',
                frequency: '15-20 Day Interval'
            },
            'Wheat': {
                fertilizer: 'DAP Base + Urea Top Dressing',
                quantity: '100 kg Urea/acre',
                water: '5-6 Critical Stage Irrigations',
                pest: 'Aphid Infestation',
                pesticide: 'Imidacloprid 17.8 SL',
                frequency: 'Weekly Scouting Required'
            },
            'Sugarcane': {
                fertilizer: 'Nitrogen Enriched (Urea)',
                quantity: '150-200 kg N/ha',
                water: '10-Day Interval (Summer)',
                pest: 'Pyrilla Perpusilla',
                pesticide: 'Malathion 50 EC',
                frequency: 'Monthly Application'
            },
            'Jute': {
                fertilizer: 'N-P-K Complex (40-20-20)',
                quantity: '40 kg N/ha',
                water: 'Rainfed / Supplementary',
                pest: 'Hairy Caterpillar',
                pesticide: 'Endosulfan (Restricted Use)',
                frequency: 'Upon Larval Appearance'
            },
            'Maize': {
                fertilizer: 'NPK Ratio 120:60:40',
                quantity: 'Apply in Split Doses',
                water: 'Prevent Water Logging',
                pest: 'Fall Armyworm',
                pesticide: 'Emamectin Benzoate',
                frequency: 'Weekly Monitoring'
            }
        }
    },
    black: {
        crops: ['Cotton', 'Soybean', 'Jowar', 'Sunflower', 'Gram'],
        recommendations: {
            'Cotton': {
                fertilizer: 'NPK Mix (100:50:50)',
                quantity: 'Split Application Protocol',
                water: 'Drip Irrigation System',
                pest: 'Pink Bollworm',
                pesticide: 'Profenofos 50 EC',
                frequency: '10-14 Day Cycle'
            },
            'Soybean': {
                fertilizer: 'DAP + Sulphur Mix',
                quantity: '20 kg N : 60 kg P / ha',
                water: 'Critical at Pod Filling',
                pest: 'Stem Fly Maggot',
                pesticide: 'Thiamethoxam',
                frequency: 'Single Dose at 20 DAS'
            },
            'Jowar': {
                fertilizer: 'NPK Standard 80:40:40',
                quantity: 'Soil Test Based',
                water: '3-4 Irrigation Cycles',
                pest: 'Shoot Fly',
                pesticide: 'Cypermethrin',
                frequency: 'Early Growth Stage'
            },
            'Sunflower': {
                fertilizer: 'NPK 60:40:30 + Boron',
                quantity: 'Include Micronutrients',
                water: 'Flower Initiation Phase',
                pest: 'Head Borer',
                pesticide: 'Heliothis NP Virus',
                frequency: 'Twice during Flowering'
            },
            'Gram': {
                fertilizer: 'DAP (Low Nitrogen)',
                quantity: '15 kg N / ha Starter',
                water: 'Pre-flowering Phase Only',
                pest: 'Pod Borer',
                pesticide: 'Quinalphos',
                frequency: 'At Pod Formation'
            }
        }
    },
    red: {
        crops: ['Groundnut', 'Ragi', 'Potato', 'Tobacco', 'Millets'],
        recommendations: {
            'Groundnut': {
                fertilizer: 'Gypsum + Phosphorus',
                quantity: '400 kg Gypsum/ha',
                water: 'Sprinkler System Recommended',
                pest: 'White Grub',
                pesticide: 'Chlorpyriphos Soil Drench',
                frequency: 'Pre-sowing Treatment'
            },
            'Ragi': {
                fertilizer: 'FYM + NPK Complex',
                quantity: '50:40:25 kg/ha',
                water: 'Mostly Rainfed',
                pest: 'Blast Disease (Fungal)',
                pesticide: 'Tricyclazole',
                frequency: 'Upon Symptom Appearance'
            },
            'Potato': {
                fertilizer: 'High N & K Requirement',
                quantity: '120:80:100 kg/ha',
                water: 'Furrow Irrigation',
                pest: 'Potato Tuber Moth',
                pesticide: 'Bacillus thuringiensis (Bt)',
                frequency: '10 Day Interval'
            },
            'Tobacco': {
                fertilizer: 'Potassium Sulphate',
                quantity: 'Variety Specific',
                water: 'Avoid Chlorinated Water',
                pest: 'Tobacco Caterpillar',
                pesticide: 'Neem Oil Extract',
                frequency: 'Weekly Application'
            },
            'Millets': {
                fertilizer: 'Organic Compost',
                quantity: '5 tons/ha',
                water: 'Minimal Requirement',
                pest: 'Shoot Fly',
                pesticide: 'Minimal Chemical Intervention',
                frequency: 'Rarely Required'
            }
        }
    },
    laterite: {
        crops: ['Tea', 'Coffee', 'Rubber', 'Cashew', 'Coconut'],
        recommendations: {
            'Tea': {
                fertilizer: 'Ammonium Sulphate',
                quantity: 'Bush Health Dependent',
                water: 'Sprinklers during Drought',
                pest: 'Tea Mosquito Bug',
                pesticide: 'Thiacloprid',
                frequency: 'Post Plucking Cycle'
            },
            'Coffee': {
                fertilizer: 'NPK 140:90:120',
                quantity: '3 Annual Splits',
                water: 'Blossom Showers Required',
                pest: 'Coffee Berry Borer',
                pesticide: 'Beauveria bassiana',
                frequency: 'Berry Setting Stage'
            },
            'Rubber': {
                fertilizer: 'NPKMg Standard',
                quantity: 'Standard Mixtures',
                water: 'Rainfed',
                pest: 'Powdery Mildew',
                pesticide: 'Sulphur Dusting',
                frequency: 'Weekly in Season'
            },
            'Cashew': {
                fertilizer: 'NPK 500:125:125 g/tree',
                quantity: 'Annual Application',
                water: 'Establishment Stage Only',
                pest: 'Stem Borer',
                pesticide: 'Manual Removal / Chlorpyriphos',
                frequency: 'Monthly Inspection'
            },
            'Coconut': {
                fertilizer: 'Common Salt + NPK',
                quantity: '1kg Salt + Standard NPK',
                water: 'Drip 50L/Day',
                pest: 'Rhinoceros Beetle',
                pesticide: 'Pheromone Traps',
                frequency: 'Continuous Monitoring'
            }
        }
    },
    desert: {
        crops: ['Bajra', 'Guar', 'Date Palm', 'Mustard'],
        recommendations: {
            'Bajra': {
                fertilizer: 'Urea (Low Dosage)',
                quantity: '40 kg N/ha',
                water: 'Rainfed',
                pest: 'White Grub',
                pesticide: 'Phorate Granules',
                frequency: 'Soil Application'
            },
            'Guar': {
                fertilizer: 'Phosphorus Focus',
                quantity: '40 kg P2O5/ha',
                water: 'Drought Tolerant',
                pest: 'Bacterial Blight',
                pesticide: 'Streptocycline',
                frequency: 'Seed Treatment'
            },
            'Date Palm': {
                fertilizer: 'Organic Manure',
                quantity: '50kg/tree/year',
                water: 'Drip System Mandatory',
                pest: 'Red Palm Weevil',
                pesticide: 'Insecticide Injection',
                frequency: 'Curative Basis'
            },
            'Mustard': {
                fertilizer: 'Sulphur + NPK',
                quantity: '80:40:40 kg/ha',
                water: '2 Irrigation Cycles',
                pest: 'Painted Bug',
                pesticide: 'Malathion Dust',
                frequency: 'Seedling Stage'
            }
        }
    }
};
