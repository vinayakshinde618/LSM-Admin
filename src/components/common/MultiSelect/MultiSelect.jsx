import React, { useState, useRef, useEffect } from 'react';

export default function MultipleSelect({ options = [] }) {
    const [selectedNames, setSelectedNames] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);
    const [inputWidth, setInputWidth] = useState(300);

    useEffect(() => {
        if (inputRef.current) {
            setInputWidth(inputRef.current.offsetWidth);
        }
    }, []);

    const handleSelect = (eventKey) => {
        setSelectedNames((prev) =>
            prev.includes(eventKey)
                ? prev.filter((name) => name !== eventKey)
                : [...prev, eventKey]
        );
    };

    const handleSelectAll = () => {
        if (selectedNames.length === options.length) {
            setSelectedNames([]);
        } else {
            setSelectedNames(options);
        }
    };

    return (
        <div
            className='m-3'
            style={{ width: inputWidth, position: 'relative' }}
        >
            <div className='form-group position-relative'>
                <input
                    ref={inputRef}
                    type='text'
                    className='form-control'
                    placeholder='Select Names'
                    value={selectedNames.join(', ')}
                    readOnly
                    onClick={() => setShowDropdown(!showDropdown)}
                    style={{ cursor: 'pointer' }}
                />
                <label
                    style={{
                        position: 'absolute',
                        top: '-8px',
                        left: '12px',
                        background: 'white',
                        padding: '0 4px',
                        fontSize: '12px',
                        color: '#6c757d',
                    }}
                >
                    Name
                </label>
            </div>
            {showDropdown && (
                <div
                    ref={dropdownRef}
                    style={{
                        width: inputWidth,
                        position: 'absolute',
                        zIndex: 1000,
                        background: 'white',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                        padding: '10px',
                    }}
                >
                    <div className='form-check'>
                        <input
                            type='checkbox'
                            className='form-check-input'
                            id='selectAll'
                            checked={selectedNames.length === options.length}
                            onChange={handleSelectAll}
                        />
                        <label className='form-check-label' htmlFor='selectAll'>
                            Select All
                        </label>
                    </div>
                    {options.map((name) => (
                        <div key={name} className='form-check'>
                            <input
                                type='checkbox'
                                className='form-check-input'
                                id={name}
                                checked={selectedNames.includes(name)}
                                onChange={() => handleSelect(name)}
                            />
                            <label className='form-check-label' htmlFor={name}>
                                {name}
                            </label>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
