export interface DiagnosisHealthStat {
    value: number;
    levels: string;
}

export interface BloodPressure {
    systolic: DiagnosisHealthStat;
    diastolic: DiagnosisHealthStat;
}

export interface DiagnosisHistoryEntry {
    month: string;
    year: number;
    blood_pressure: BloodPressure;
    heart_rate: DiagnosisHealthStat;
    respiratory_rate: DiagnosisHealthStat;
    temperature: DiagnosisHealthStat;
}

export interface Diagnostic {
    name: string;
    description: string;
    status: string;
}

export interface Patient {
    name: string;
    gender: string;
    age: number;
    profile_picture: string;
    date_of_birth: string;
    phone_number: string;
    emergency_contact: string;
    insurance_type: string;
    diagnosis_history: DiagnosisHistoryEntry[];
    diagnostic_list: Diagnostic[];
    lab_results: string[];
}
