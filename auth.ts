export interface UserProfile {
    username: string;
    metrics: {
        loginCount: number;
        lastLogin: string;
    }
}

const STORAGE_KEY = 'pixxel_user_creds';
const PROFILE_KEY = 'pixxel_user_profile';

export const auth = {
    // Simulate Signup/Login (Just saves/validates against last saved for now, or just allows entry)
    // For this prototype, we'll just strict save 'admin' 'password' style simple logic 
    // OR actually save what they type to simulate a real DB.

    signup: (username: string, password: string): boolean => {
        if (!username || !password) return false;
        const creds = { username, password };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(creds));

        // Init profile
        const profile: UserProfile = {
            username,
            metrics: { loginCount: 1, lastLogin: new Date().toISOString() }
        };
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        return true;
    },

    login: (username: string, password: string): boolean => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return false;

        const creds = JSON.parse(stored);
        if (creds.username === username && creds.password === password) {
            // Update metrics
            const profileStr = localStorage.getItem(PROFILE_KEY);
            if (profileStr) {
                const profile = JSON.parse(profileStr);
                profile.metrics.loginCount += 1;
                profile.metrics.lastLogin = new Date().toISOString();
                localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
            }
            return true;
        }
        return false;
    },

    getUser: (): UserProfile | null => {
        const stored = localStorage.getItem(PROFILE_KEY);
        return stored ? JSON.parse(stored) : null;
    },

    logout: () => {
        localStorage.removeItem(PROFILE_KEY);
    },

    isAuthenticated: (): boolean => {
        return !!localStorage.getItem(PROFILE_KEY); // Simple check
    }
};
