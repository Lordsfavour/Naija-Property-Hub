'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useUser, useDoc, useMemoFirebase, useFirebaseApp } from "@/firebase";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Upload, Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import type { Property } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const propertyFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  price: z.coerce.number().positive("Price must be a positive number."),
  location: z.string().min(2, "Location is required."),
  type: z.enum(["House", "Apartment", "Land"]),
  bedrooms: z.coerce.number().int().min(0, "Bedrooms cannot be negative.").optional(),
  bathrooms: z.coerce.number().int().min(0, "Bathrooms cannot be negative.").optional(),
  area: z.coerce.number().positive("Area must be a positive number."),
  images: z.array(z.any()).min(1, 'Please upload at least one image.'),
  isFeatured: z.boolean().default(false),
  amenities: z.string().min(3, "At least one amenity is required."),
  videos: z.string().optional(),
});

type PropertyFormValues = z.infer<typeof propertyFormSchema>;

export default function EditPropertyPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const firebaseApp = useFirebaseApp();
  const { user } = useUser();
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const propertyRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'properties', id as string);
  }, [firestore, id]);

  const { data: property, isLoading: isPropertyLoading } = useDoc<Property>(propertyRef);
  
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
  });

  useEffect(() => {
    if (property) {
      form.reset({
        ...property,
        amenities: property.amenities.join(', '),
        videos: property.videos ? property.videos.join(', ') : '',
        images: property.images || [],
      });
      setImagePreviews(property.images || []);
    }
  }, [property, form]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    const newPreviews: string[] = [];

    newFiles.forEach(file => {
      if (file.size > MAX_FILE_SIZE) {
        toast({ variant: "destructive", title: "Error", description: `File ${file.name} is too large.`});
        return;
      }
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        toast({ variant: "destructive", title: "Error", description: `File ${file.name} has an invalid type.`});
        return;
      }
      newPreviews.push(URL.createObjectURL(file));
    });

    const combinedFiles = [...imageFiles, ...newFiles];
    const combinedPreviews = [...imagePreviews, ...newPreviews];

    setImageFiles(combinedFiles);
    setImagePreviews(combinedPreviews);
    form.setValue("images", combinedPreviews, { shouldValidate: true });
  };
  
  const removeImage = (index: number) => {
    const updatedPreviews = [...imagePreviews];
    const updatedFiles = [...imageFiles];
    const previewToRemove = updatedPreviews[index];

    updatedPreviews.splice(index, 1);
    
    // If the removed image was from a file upload, remove the file as well
    if (previewToRemove.startsWith('blob:')) {
      const fileIndex = imageFiles.findIndex(file => URL.createObjectURL(file) === previewToRemove);
      if (fileIndex > -1) {
        updatedFiles.splice(fileIndex, 1);
      }
    }

    setImagePreviews(updatedPreviews);
    setImageFiles(updatedFiles);
    form.setValue("images", updatedPreviews, { shouldValidate: true });
  };

  async function onSubmit(data: PropertyFormValues) {
    if (!firestore || !user || !property || !firebaseApp) {
        toast({ variant: "destructive", title: "Error", description: "You must be logged in to edit a property." });
        return;
    }
    
    if (user.uid !== property.agentId) {
       toast({ variant: "destructive", title: "Error", description: "You are not authorized to edit this property." });
       return;
    }

    setIsSubmitting(true);

    try {
      const storage = getStorage(firebaseApp);
      const propertyDocRef = doc(firestore, 'properties', id as string);

      // Upload new files and get their URLs
      const newImageUrls = await Promise.all(
        imageFiles.map(async (file) => {
          const storageRef = ref(storage, `properties/${id}/${file.name}`);
          await uploadBytes(storageRef, file);
          return await getDownloadURL(storageRef);
        })
      );

      // Filter out blob previews and combine with existing + new URLs
      const existingImageUrls = imagePreviews.filter(url => !url.startsWith('blob:'));
      const finalImageUrls = [...existingImageUrls, ...newImageUrls];

      const propertyData = {
        title: data.title,
        description: data.description,
        price: data.price,
        location: data.location,
        type: data.type,
        area: data.area,
        isFeatured: data.isFeatured,
        images: finalImageUrls,
        bedrooms: data.type === 'Land' ? 0 : data.bedrooms || 0,
        bathrooms: data.type === 'Land' ? 0 : data.bathrooms || 0,
        amenities: data.amenities.split(',').map(s => s.trim()),
        videos: data.videos ? data.videos.split(',').map(s => s.trim()).filter(url => url) : [],
        updatedAt: serverTimestamp(),
      };
      
      await updateDoc(propertyDocRef, propertyData);

      toast({
          title: "Success!",
          description: "Property updated successfully!",
      });
      router.push('/dashboard');
    } catch(error) {
       console.error("Error updating property:", error);
       toast({ variant: "destructive", title: "Error", description: "Failed to update property. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  if (isPropertyLoading) {
    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-6">Edit Property</h1>
            <div className="space-y-8">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-24 w-full" />
                <div className="grid md:grid-cols-2 gap-8">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
                 <Skeleton className="h-10 w-full" />
                 <Skeleton className="h-12 w-32" />
            </div>
        </div>
    )
  }

  if (!property) {
    return <p>Property not found.</p>
  }
  
  const propertyType = form.watch("type");

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-6">Edit Property</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Property Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Luxury 5-Bedroom Duplex" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe the property..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (₦)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 150000000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Lekki Phase 1, Lagos" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a property type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Apartment">Apartment</SelectItem>
                      <SelectItem value="Land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="area"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Area (sqm)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 600" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {propertyType && propertyType !== 'Land' && (
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="bedrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bedrooms</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bathrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bathrooms</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <FormField
            control={form.control}
            name="amenities"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amenities</FormLabel>
                <FormControl>
                  <Textarea placeholder="Comma-separated list, e.g., Swimming Pool, 24/7 Security" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="videos"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Property Videos</FormLabel>
                <FormControl>
                  <Textarea placeholder="Comma-separated YouTube or Vimeo video URLs" {...field} />
                </FormControl>
                <FormDescription>
                  Provide comma-separated URLs for your property videos.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="images"
            render={() => (
              <FormItem>
                <FormLabel>Property Images</FormLabel>
                <FormControl>
                   <div className="relative border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                     <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                     <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80">
                        <span>Upload or replace images</span>
                        <Input id="file-upload" type="file" multiple onChange={handleImageChange} accept={ACCEPTED_IMAGE_TYPES.join(",")} className="sr-only" />
                     </label>
                     <p className="text-xs text-muted-foreground mt-1">PNG, JPG, WEBP up to 5MB</p>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {imagePreviews.map((src, index) => (
                <div key={src} className="relative group aspect-video">
                  <Image src={src} alt={`Preview ${index}`} fill className="rounded-md object-cover" />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-1 right-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(index)}
                    aria-label="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <FormField
            control={form.control}
            name="isFeatured"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel>Feature this property</FormLabel>
                  <FormDescription>
                    Featured properties will be shown on the homepage.
                  </FormDescription>
                </div>
                 <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting}>
             {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
             {isSubmitting ? 'Updating...' : 'Update Property'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
