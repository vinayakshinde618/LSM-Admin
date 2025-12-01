import { useEffect } from 'react';
import feather from 'feather-icons';

const ChevronRightIcon = () => {
    useEffect(() => {
        feather.replace(); // Initialize icons
    }, []);

    return <i data-feather='chevron-right'></i>;
};

const ChevronDownIcon = () => {
    useEffect(() => {
        feather.replace(); // Initialize icons
    }, []);

    return <i data-feather='chevron-down'></i>;
};

export { ChevronRightIcon, ChevronDownIcon };
