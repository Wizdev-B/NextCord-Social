import React, { createContext, useContext, useState, useCallback, useEffect } from "react"

// --- Storage keys --------
const ACCOUNTS_KEY = 'nextcord_account';
const SESSION_KEY = 'nextcord_session';

// --- Helpers ------
const getAccounts = () => {
    try {return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')}
    catch { return [] }
}

const saveAccounts = (accounts) => localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))

const getSession = () => {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    } catch {
        return null
    }
}

const saveSession = (user) => localStorage.setItem(SESSION_KEY, JSON.stringify(user))

const clearSession = () => localStorage.removeItem(SESSION_KEY)

const AuthContext = createContext(null)

export function AuthProvider({children}) {
    //Rehydration from the local storage
    const [currentUser, setCurrentUser] = useState(() => getSession())
    const [isAuthenticated, setIsAuthenticated] = useState(() => !!getSession())
    const [authView, setAuthView] = useState('login') // login | 'register'

    const register = useCallback(({ email, password, firstName, lastName }) => {
        const accounts = getAccounts()

        //validate uniqueness
        if (accounts.find(a => a.email.toLowerCase() === email.toLowerCase())) {
            return {success: false, error: 'An account with that email already exists.'}
        }

        const newUser = {
            id: `u_${Date.now()}`, 
            email: email.trim().toLowerCase(),
            password: password,
            firstName: firstName.trim() || 'User',
            lastName: lastName.trim() || '',
            username: email.split('@')[0].replace(/[^A-Z0-9_]/gi, '_').toLowerCase(),
            image: `https://dummyjson.com/image/avatar/${Math.floor(Math.random() * 40) + 1}`,
            address: {city: 'Your City'},
            occupation: 'professional',
            interest: [],
            bio: '',
            followers: 0,
            following: 0,
            posts: 0,
            isVerified: false,
            createdAt: new Date().toISOString()
        }

        saveAccounts([...accounts, newUser])

        const {password: _pw, ...sessionUser} = newUser
        saveSession(sessionUser)
        setCurrentUser(sessionUser)
        setIsAuthenticated(true)
        return {success: true}
    }, [])

    //login
    const login = useCallback(({email, password}) => {
        const accounts = getAccounts()
        const found = accounts.find(
           a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        )

        if (!found) {
            return {success: false, error: 'invalid email or password.'}
        }

        const {password: _pw, ...sessionUser} = found
        saveSession(sessionUser)
        setCurrentUser(sessionUser)
        setIsAuthenticated(true)

        return {success: true}
    }, [])

    const logout = useCallback(()=> {
        clearSession()
        setCurrentUser(null)
        setIsAuthenticated(false)
    }, [])

    //to update profile
    const updatedProfile = useCallback(() => {
        setCurrentUser(prev => {
            const updated = {...prev, ...updates}
            saveSession(updated)


            const accounts = getAccounts()
            const idx = accounts.findIndex(a => a.id === updated.id)
            if (idx !== -1) {
                accounts[idx] = { ...accounts[idx], ...updates}
                saveAccounts(accounts)
            }
            return updated
        })
    }, [])

    return (
        <AuthContext.Provider value={{currentUser, isAuthenticated, authView, setAuthView, register, login, logout, updatedProfile}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
        return ctx;
}