'use client';

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

export interface Filters {
    searchTerm: string;
    propertyType: 'All' | 'House' | 'Apartment' | 'Land';
    priceRange: [number, number];
}

interface FilterControlsProps {
    filters: Filters;
    onFilterChange: (newFilters: Filters) => void;
}

export function FilterControls({ filters, onFilterChange }: FilterControlsProps) {
    const handleReset = () => {
        onFilterChange({
            searchTerm: '',
            propertyType: 'All',
            priceRange: [0, 2000000000],
        });
    };

    return (
        <div className="bg-secondary p-6 rounded-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="Search by location or title..."
                    value={filters.searchTerm}
                    onChange={e => onFilterChange({ ...filters, searchTerm: e.target.value })}
                    className="pl-10"
                />
            </div>
            <div>
                <Select
                    value={filters.propertyType}
                    onValueChange={(value: Filters['propertyType']) => onFilterChange({ ...filters, propertyType: value })}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="House">House</SelectItem>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="Land">Land</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Price Range</span>
                        <span>₦{filters.priceRange[0].toLocaleString()} - ₦{filters.priceRange[1].toLocaleString()}</span>
                    </div>
                    <Slider
                        min={0}
                        max={2000000000}
                        step={10000000}
                        value={filters.priceRange}
                        onValueChange={value => onFilterChange({ ...filters, priceRange: value as [number, number] })}
                    />
                </div>
                <Button onClick={handleReset} variant="ghost" className="hidden md:inline-flex">
                    <X className="mr-2 h-4 w-4"/>
                    Reset
                </Button>
            </div>
             <Button onClick={handleReset} variant="outline" className="md:hidden w-full">
                Reset Filters
            </Button>
        </div>
    );
}
