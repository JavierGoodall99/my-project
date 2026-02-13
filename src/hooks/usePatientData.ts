import { useState, useEffect } from 'react';

import { Patient } from '../types';

export const usePatientData = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPatients = async () => {
            const username = 'coalition';
            const password = 'skills-test';
            const encodedCredentials = btoa(`${username}:${password}`);

            try {
                const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
                    headers: {
                        'Authorization': `Basic ${encodedCredentials}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch patient data');
                }

                const data = await response.json();
                setPatients(data);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || 'An error occurred');
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);

    return { patients, loading, error };
};
