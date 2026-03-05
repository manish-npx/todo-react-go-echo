// This file contains utility functions for various tasks used throughout the application.

export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US').format(date);
};

export const capitalizeFirstLetter = (string: string): string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};

export const generateRandomId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};

export const isEmpty = (value: any): boolean => {
    return value === null || value === undefined || value === '';
};