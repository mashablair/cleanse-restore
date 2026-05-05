import { Injectable, inject, signal, computed } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, User, updateProfile } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { UserProfile } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);

  private currentUser = signal<User | null>(null);
  private userProfile = signal<UserProfile | null>(null);
  private loading = signal(true);

  readonly user = this.currentUser.asReadonly();
  readonly profile = this.userProfile.asReadonly();
  readonly isAuthenticated = computed(() => !!this.currentUser());
  readonly isLoading = this.loading.asReadonly();

  constructor() {
    onAuthStateChanged(this.auth, async (user) => {
      this.currentUser.set(user);
      if (user) {
        await this.loadProfile(user.uid);
      } else {
        this.userProfile.set(null);
      }
      this.loading.set(false);
    });
  }

  async signUp(email: string, password: string, displayName: string): Promise<void> {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    await updateProfile(cred.user, { displayName });

    const profile: UserProfile = {
      uid: cred.user.uid,
      email,
      displayName,
      createdAt: new Date(),
      onboardingComplete: false,
    };

    await setDoc(doc(this.firestore, `users/${cred.user.uid}`), profile);
    this.userProfile.set(profile);
  }

  async signIn(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async signOutUser(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/']);
  }

  private async loadProfile(uid: string): Promise<void> {
    const snap = await getDoc(doc(this.firestore, `users/${uid}`));
    if (snap.exists()) {
      this.userProfile.set(snap.data() as UserProfile);
    }
  }

  async markOnboardingComplete(): Promise<void> {
    const user = this.currentUser();
    if (!user) return;
    await setDoc(doc(this.firestore, `users/${user.uid}`), { onboardingComplete: true }, { merge: true });
    this.userProfile.update(p => p ? { ...p, onboardingComplete: true } : p);
  }
}
