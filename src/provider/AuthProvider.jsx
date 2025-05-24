import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const provider = new GoogleAuthProvider()

  //create user
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // signin user
  const signinUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // sign in google 
  const signInGoogle = () => {
    setLoading(true)
    return signInWithPopup(auth,provider)
  }

  //   update user
  const updateUser = (updateData) => {
    return updateProfile(auth.currentUser, updateData);
  };

  // log out user
  const logOut = () => {
    return signOut(auth);
  };
  // ---------------------
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (createUser) => {
      setUser(createUser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);
  // ----------------------------

  const userInfo = {
    user,
    setUser,
    loading,
    setLoading,
    createUser,
    signinUser,
    updateUser,
    logOut,
    signInGoogle
  };
  return <AuthContext value={userInfo}>{children}</AuthContext>;
};

export default AuthProvider;
