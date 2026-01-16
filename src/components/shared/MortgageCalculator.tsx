"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

export function MortgageCalculator({ propertyPrice: initialPrice = 100000000 }) {
  const [propertyPrice, setPropertyPrice] = useState(initialPrice);
  const [downPayment, setDownPayment] = useState(initialPrice * 0.2);
  const [interestRate, setInterestRate] = useState(18);
  const [loanTerm, setLoanTerm] = useState(20);

  useEffect(() => {
    setPropertyPrice(initialPrice);
    setDownPayment(initialPrice * 0.2);
  }, [initialPrice]);

  const monthlyPayment = useMemo(() => {
    const principal = propertyPrice - downPayment;
    if (principal <= 0) return 0;
    
    const monthlyInterestRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (monthlyInterestRate === 0) return principal / numberOfPayments;

    const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments);
    const denominator = Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1;
    
    if (denominator === 0) return 0;

    return (principal * numerator) / denominator;
  }, [propertyPrice, downPayment, interestRate, loanTerm]);

  const formatCurrency = (value: number) => {
    return `₦${Math.round(value).toLocaleString()}`;
  };

  return (
    <Card className="w-full mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-center font-bold text-2xl">
          Mortgage Calculator
        </CardTitle>
        <CardDescription className="text-center">
            Estimate your monthly payments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-1 gap-8">
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="propertyPrice">Property Price</label>
                <span className="font-semibold">{formatCurrency(propertyPrice)}</span>
              </div>
              <Slider
                id="propertyPrice"
                min={10000000}
                max={1000000000}
                step={1000000}
                value={[propertyPrice]}
                onValueChange={(vals) => setPropertyPrice(vals[0])}
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="downPayment">Down Payment</label>
                <span className="font-semibold">{formatCurrency(downPayment)}</span>
              </div>
               <Slider
                id="downPayment"
                min={0}
                max={propertyPrice}
                step={1000000}
                value={[downPayment]}
                onValueChange={(vals) => setDownPayment(vals[0])}
              />
            </div>
             <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="interestRate">Interest Rate</label>
                <span className="font-semibold">{interestRate}%</span>
              </div>
              <Slider
                id="interestRate"
                min={1}
                max={35}
                step={0.5}
                value={[interestRate]}
                onValueChange={(vals) => setInterestRate(vals[0])}
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="loanTerm">Loan Term</label>
                <span className="font-semibold">{loanTerm} years</span>
              </div>
              <Slider
                id="loanTerm"
                min={1}
                max={30}
                step={1}
                value={[loanTerm]}
                onValueChange={(vals) => setLoanTerm(vals[0])}
              />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center bg-secondary rounded-lg p-6 text-center mt-4">
            <p className="text-muted-foreground">Estimated Monthly Payment</p>
            <p className="text-3xl md:text-4xl font-bold text-primary mt-2">
              {formatCurrency(monthlyPayment)}
            </p>
            <p className="mt-4 text-xs text-muted-foreground max-w-xs">
                This is an estimate and does not include taxes or insurance. Please consult with a financial advisor.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
