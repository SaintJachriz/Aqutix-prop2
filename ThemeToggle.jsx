import {useState} from 'react'
import { Sun, Moon } from 'lucide-react'
export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false)


    function handleToggle () {
        if (isDarkMode) {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('Theme', 'Light');
        setIsDarkMode(false)
        } else {
            document.documentElement.classList.add('dark')
            localStorage.setItem('Theme', 'Dark')
            setIsDarkMode(true)
        }
    }
    return (
        <div className='w-6 absolute right-2 top-5'>
            <button onClick={handleToggle} className='cursor-pointer'>
                {isDarkMode ? (
                    <Moon size={24} className='text-blue-500 hover:shadow-blue-400' />  
                ) : (
                    <Sun  size={24} className='text-yellow-500 hover:text-shadow-amber-300'/>
                )}
            </button>
        </div>
    )
}

// Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass