import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductById, getRelatedProducts } from "@/data/products";
import { ProductDetailView } from "@/components/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Piece Not Found" };
  }
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  return <ProductDetailView product={product} related={related} />;
}
