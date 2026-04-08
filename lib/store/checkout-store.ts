import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Address } from '../types';

export type CheckoutStep = 'shipping' | 'payment' | 'review' | 'confirmation';

interface CheckoutState {
  currentStep: CheckoutStep;
  shippingAddress: Partial<Address> | null;
  billingAddress: Partial<Address> | null;
  shippingMethod: 'standard' | 'express' | 'overnight' | null;
  paymentMethod: 'card' | 'bank' | null;
  orderId: string | null;
  isProcessing: boolean;
  error: string | null;

  // Actions
  setCurrentStep: (step: CheckoutStep) => void;
  setShippingAddress: (address: Partial<Address>) => void;
  setBillingAddress: (address: Partial<Address>) => void;
  setShippingMethod: (method: 'standard' | 'express' | 'overnight') => void;
  setPaymentMethod: (method: 'card' | 'bank') => void;
  setIsProcessing: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setOrderId: (id: string) => void;
  nextStep: () => void;
  previousStep: () => void;
  reset: () => void;
}

const steps: CheckoutStep[] = ['shipping', 'payment', 'review', 'confirmation'];

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      currentStep: 'shipping',
      shippingAddress: null,
      billingAddress: null,
      shippingMethod: null,
      paymentMethod: null,
      orderId: null,
      isProcessing: false,
      error: null,

      setCurrentStep: (step) => set({ currentStep: step }),

      setShippingAddress: (address) => set({ shippingAddress: address }),

      setBillingAddress: (address) => set({ billingAddress: address }),

      setShippingMethod: (method) => set({ shippingMethod: method }),

      setPaymentMethod: (method) => set({ paymentMethod: method }),

      setIsProcessing: (loading) => set({ isProcessing: loading }),

      setError: (error) => set({ error }),

      setOrderId: (id) => set({ orderId: id }),

      nextStep: () => {
        const state = get();
        const currentIndex = steps.indexOf(state.currentStep);
        if (currentIndex < steps.length - 1) {
          set({ currentStep: steps[currentIndex + 1] });
        }
      },

      previousStep: () => {
        const state = get();
        const currentIndex = steps.indexOf(state.currentStep);
        if (currentIndex > 0) {
          set({ currentStep: steps[currentIndex - 1] });
        }
      },

      reset: () => {
        set({
          currentStep: 'shipping',
          shippingAddress: null,
          billingAddress: null,
          shippingMethod: null,
          paymentMethod: null,
          orderId: null,
          isProcessing: false,
          error: null,
        });
      },
    }),
    {
      name: 'checkout-storage',
      partialize: (state) => ({
        currentStep: state.currentStep,
        shippingAddress: state.shippingAddress,
        billingAddress: state.billingAddress,
        shippingMethod: state.shippingMethod,
        paymentMethod: state.paymentMethod,
      }),
    }
  )
);
