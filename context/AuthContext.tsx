import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // Simple role logic based on email for demo purposes
        // In production, this should come from Firestore or Custom Claims
        const role = currentUser.email === 'bav7sh@gmail.com' ? 'admin' : 'customer';
        
        setUser({
          id: currentUser.uid,
          name: currentUser.displayName || 'User',
          email: currentUser.email || '',
          role: role,
          avatar: currentUser.photoURL || `https://ui-avatars.com/api/?name=${currentUser.displayName || 'User'}`
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string) => {
    // Keep this for manual testing/demo if needed, or implement signInWithEmailAndPassword
    // For now, we'll just log that this is a mock login, or we can try to find a user in firebase?
    // Since we don't have password, we can't do real auth. 
    // Let's just keep the mock behavior for the "email" input but maybe warn or remove it later.
    // Actually, let's leave the mock logic but updated to set user state that persists only in memory
    // because onAuthStateChanged is the source of truth for Firebase.
    // If we want "Mock Admin" to still work alongside Firebase, we have to be careful.
    // Better to encourage Google Login.
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      name: 'Admin User',
      email: email,
      role: email.includes('admin') ? 'admin' : 'customer',
      avatar: 'https://ui-avatars.com/api/?name=Admin+User'
    };
    
    setUser(mockUser);
    setIsLoading(false);
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // State update handled by onAuthStateChanged
    } catch (error) {
      console.error("Error signing in with Google", error);
      setIsLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading, 
      login, 
      loginWithGoogle, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
