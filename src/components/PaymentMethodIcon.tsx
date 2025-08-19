import React from 'react';
import upiIcon from '../assets/icons/upi.svg';
import cardIcon from '../assets/icons/card.svg';
import walletIcon from '../assets/icons/wallet.svg';
import netbankingIcon from '../assets/icons/netbanking.svg';
import emiIcon from '../assets/icons/emi.png';
import paytmIcon from '../assets/icons/paytm.png';
import phonepeIcon from '../assets/icons/phonepe.svg';
import googlepayIcon from '../assets/icons/googlepay.svg';
import airtelPaymentsIcon from '../assets/icons/airtelpaymentsbank.png';
import amazonPayIcon from '../assets/icons/amazon-pay.png';
import lazypayIcon from '../assets/icons/lazypay.png';
import zestmoneyIcon from '../assets/icons/zest-money.png';
import simplIcon from '../assets/icons/simpl.svg';
import codIcon from '../assets/icons/Cash-on-delivery.png';
import bnplIcon from '../assets/icons/BNPL-NEW.png';
import credPayIcon from '../assets/icons/cred-pay.png';
import freechargeIcon from '../assets/icons/freecharge-logo.png';
import mobikwikIcon from '../assets/icons/mobikwik1.png';
import bhimIcon from '../assets/icons/bhim.svg';

interface PaymentMethodIconProps {
  type: 'upi' | 'card' | 'wallet' | 'netbanking' | 'bnpl' | 'emi' | 'cod' | 'paytm' | 'phonepe' | 'googlepay' | 'airtel' | 'amazon-pay' | 'lazypay' | 'zestmoney' | 'simpl' | 'credpay' | 'freecharge' | 'mobikwik' | 'bhim';
  className?: string;
}

export const PaymentMethodIcon: React.FC<PaymentMethodIconProps> = ({ type, className = "w-10 h-10" }) => {
  const icons = {
    upi: <img src={upiIcon} alt="UPI" className={className} />,
    card: <img src={cardIcon} alt="Card" className={className} />,
    wallet: <img src={walletIcon} alt="Wallet" className={className} />,
    netbanking: <img src={netbankingIcon} alt="Net Banking" className={className} />,
    bnpl: <img src={bnplIcon} alt="BNPL" className={`${className} object-contain`} />,
    emi: <img src={emiIcon} alt="EMI" className={`${className} object-contain p-1`} />,
    paytm: <img src={paytmIcon} alt="Paytm" className={`${className} object-contain p-1`} />,
    phonepe: <img src={phonepeIcon} alt="PhonePe" className={className} />,
    googlepay: <img src={googlepayIcon} alt="Google Pay" className={className} />,
    airtel: <img src={airtelPaymentsIcon} alt="Airtel Payments Bank" className={`${className} object-contain p-1`} />,
    'amazon-pay': <img src={amazonPayIcon} alt="Amazon Pay" className={`${className} object-contain p-1`} />,
    lazypay: <img src={lazypayIcon} alt="LazyPay" className={`${className} object-contain p-1`} />,
    zestmoney: <img src={zestmoneyIcon} alt="ZestMoney" className={`${className} object-contain p-1`} />,
    simpl: <img src={simplIcon} alt="Simpl" className={className} />,
    credpay: <img src={credPayIcon} alt="CRED Pay" className={`${className} object-contain p-1`} />,
    freecharge: <img src={freechargeIcon} alt="Freecharge" className={`${className} object-contain p-1`} />,
    mobikwik: <img src={mobikwikIcon} alt="MobiKwik" className={`${className} object-contain p-1`} />,
    bhim: <img src={bhimIcon} alt="BHIM" className={className} />,
    cod: <img src={codIcon} alt="Cash on Delivery" className={`${className} object-contain p-1`} />
  };

  return icons[type] || <img src={upiIcon} alt="Payment" className={className} />;
};