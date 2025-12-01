import React, { useState } from 'react';

export const Accordion = ({ items }) => {
    const [openItem, setOpenItem] = useState(null);

    const toggleItem = (index) => {
        setOpenItem(openItem === index ? null : index);
    };

    return (
        <div className='accordion'>
            {items.map((item, index) => (
                <div className='accordion-item' key={index}>
                    <h2 className='accordion-header'>
                        <button
                            className={`accordion-button ${
                                openItem === index ? '' : 'collapsed'
                            }`}
                            type='button'
                            onClick={() => toggleItem(index)}
                        >
                            {item.title}
                        </button>
                    </h2>
                    <div
                        className={`accordion-collapse collapse ${
                            openItem === index ? 'show' : ''
                        }`}
                    >
                        <div className='accordion-body'>{item.content}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};
