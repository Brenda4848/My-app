"use client"
import React, { useState, useEffect } from 'react'

export default function Dashboard() {
    const [system, setSystem] = useState(() => {
        const saved = localStorage.getItem("sentinel")
        return saved
            ? JSON.parse(saved)
            : {
                systemName: "Elitecorporation",
                metrics: {
                    cpu: { usage: 45, temperature: 60 },
                    memory: { used: 8, total: 16 }
                },
                lastUpdated: new Date().toLocaleTimeString()
            };
    });

  useEffect(() => {
    const interval = setInterval(() => {
        setSystem((prev) => ({
            ...prev,
            metrics: {
                ...prev.metrics,
                cpu:{
                    ...prev.metrics.cpu,
                    usage: Math.floor(Math.random() * 100)
                }
            },
            lastUpdated: new Date().toLocaleTimeString()
        }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

    useEffect(() => {
        localStorage.setItem("sentinel", JSON.stringify(system));
    }, [system]);
    return (
        <div className='p-6'>
            <h1 className='text-xl font-bold'>{system.systemName}</h1>
            <div className='mt-4 border p-4 bg-purple-600'>
                <h2 className='font-semibold'>CPU Metrics</h2>
                <p>CPU Usage: {system?.metrics?.cpu?.usage}%</p>
                <p>CPU Temp: {system?.metrics?.cpu?.temperature}C</p>
            </div>

            <div className='mt-4 border p-4 bg-emerald-700'>
                <h2 className='font-semibold'>Memory Metrics</h2>
                <p>Memory Usage: {system?.metrics?.memory?.used}GB</p>
                <p>Total Memory: {system?.metrics?.memory?.total}GB</p>
            </div>

            <p className='mt-4 text-gray-500'>Last Updated: {system.lastUpdated}
            </p>

            <button onClick={() => (setSystem?.metrics?.cpu?.usage + 1)}
                className='mt-4 bg-teal-500 text-white px-4 py-2'>
                    Simulate CPU Tick
            </button>
        </div>
    );
}
