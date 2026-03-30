"use client"
import React, { useState } from 'react'

export default function Grocery() {
    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [searchTerm, setSearchTerm] = useState("")

    const visibleItems = items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleAdd = () => {
        if (!inputValue.trim()) return;

        const newItem = {
            id: Date.now().toString(),
            name: inputValue,
            isPurchased: false
        };

        setItems(prev => [...prev, newItem]);
        setInputValue("")
    };

    const toogleItem = (id) => {
        setItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, isPurchased: !item.isPurchased }
                    : item
            )
        );
    };

    const deleteItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }

    return (
        <div className='p-4 max-w-md mx-auto'>
            <h1 className='text-xl font-bold mb-4'>Grocery List</h1>

            <div className='flex gap-2 mb-3'>
                <input className='border p-2 flex-1'
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder='Add item...' />   

                <button onClick={handleAdd} className='bg-emerald-500 text-white px-4'>
                    Add
                </button>
            </div>

            <input className='border p-2 w-full mb-4'
                placeholder='search items...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            {visibleItems.length === 0 ? (
                <p className='text-gray-600'>No items found</p>
                
            ) : (
                <ul className='space-y-2'>
                    {visibleItems.map(item => (
                        <li key={item.id}
                            className='flex justify-between items-center border p-2'>

                            <span onClick={() => toogleItem(item.id)}
                                className={`cursor-pointer ${item.isPurchased ? "line-through text-gray-600" : ""
                                    }`}>
                                {item.name}
                            </span>

                            <button onClick={() => deleteItem(item.id)}
                                className='text-red-600'
                            >
                                trash
                            </button>

                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
