import React, { useEffect, useState } from 'react';

const MessageDisplay = ({ message, visible = true }) => {
    // local state so the component can toggle visibility with its own button
    const [isVisible, setIsVisible] = useState(visible);

    // keep local state in sync if the parent changes the `visible` prop
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);

    const toggle = () => setIsVisible(v => !v);

    // count how many times the toggle button was clicked
    const [clickCount, setClickCount] = React.useState(0);
    const [showClickCount, setShowClickCount] = React.useState(true);

    // this counter is incremented by the separate "Click me" button
    const [clickMeCount, setClickMeCount] = React.useState(0);

    const handleToggle = () => {
        setClickCount(c => c + 1);
        toggle();
    };

    const handleClickMe = () => {
        setClickMeCount(c => c + 1);
    };

    const toggleShowCount = () => setShowClickCount(s => !s);

    return (
        <div className="mt-4">
            <div className="mb-2 flex items-center gap-3">
                <button
                    onClick={handleToggle}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    aria-pressed={isVisible}
                >
                    {isVisible ? 'Hide Message' : 'Show Message'}
                </button>

                {/* Separate Click Me button for counting clicks */}
                <button
                    onClick={handleClickMe}
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                >
                    Click me
                </button>

                {/* Button to show/hide the click count */}
                <button
                    onClick={toggleShowCount}
                    className="px-2 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                >
                    {showClickCount ? 'Hide Count' : 'Show Count'}
                </button>

                {/* Display counts when allowed */}
                {showClickCount && (
                    <span className="text-sm text-gray-600">Clicks: <strong>{clickMeCount}</strong></span>
                )}
            </div>

            {/* Conditional Rendering */}
            { isVisible ? (
                <p className='text-gray-600 font-semibold'>{message}</p>
            ) : (
                <p className='text-gray-400 italic'>Message is hidden.</p>
            )}
        </div>
    );
};
export default MessageDisplay;
