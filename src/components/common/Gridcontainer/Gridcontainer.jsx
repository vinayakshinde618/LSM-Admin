import React from 'react';

export const GridContainer = ({ items, columns }) => {
    return (
       <div className="container mt-1">
             <div className="row">
                {items.map((item, index) => (
                    <div
                      key={index}
                      className={`col-12 col-sm-6 ${columns === 3 ? "col-md-4" : "col-md-6"} col-lg-${12 / columns} mb-3`}
                     >
                        <div className="card shadow-sm p-2 custom-grid-card">
                             <div className="card-body">
                                <p
                                    className='fw-semibold text-uppercase text-muted mb-2'
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontSize: '11px',
                                    }}
                                >
                                    {item.title}
                                </p>
                                <h4>{item.count}</h4>
                                <div className='d-flex align-items-center gap-2 mt-3'>
                                    <span
                                        className='fs-11 text-danger badge px-2 py-1 card-span'
                                    >
                                        {item.badge}
                                    </span>
                                    <span
                                        className='fs-11 text-muted'
                                        style={{
                                            fontFamily: 'Inter, sans-serif',
                                            fontSize: '11px',
                                        }}
                                    >
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
