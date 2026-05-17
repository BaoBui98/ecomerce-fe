"use client"
import { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, Package, DollarSign, Box } from 'lucide-react';
import ProductModal from '@/components/product/ProductModal';


interface Product {
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    created_at: string;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        // setLoading(true);
        // const { data, error } = await supabase
        //   .from('products')
        //   .select('*')
        //   .order('created_at', { ascending: false });

        // if (error) {
        //   console.error('Error fetching products:', error);
        // } else {
        //   setProducts(data || []);
        // }
        // setLoading(false);
    };

    const handleOpenModal = (product?: Product) => {
        setEditingProduct(product || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleProductSaved = () => {
        handleCloseModal();
        fetchProducts();
    };

    const handleDelete = async (id: string) => {
        // if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;

        // setDeleting(id);
        // const { error } = await supabase.from('products').delete().eq('id', id);

        // if (error) {
        //   console.error('Error deleting product:', error);
        //   alert('Lỗi khi xóa sản phẩm');
        // } else {
        //   setProducts((prev) => prev.filter((p) => p.id !== id));
        // }
        // setDeleting(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Quản lý sản phẩm</h1>
                        <p className="text-slate-500 mt-1">
                            {products.length} sản phẩm trong kho
                        </p>
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-white font-medium py-2.5 px-4 rounded-lg transition duration-150 sm:w-auto w-full"
                    >
                        <Plus className="w-5 h-5" />
                        Thêm sản phẩm
                    </button>
                </div>

                {/* Content */}
                {!loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin">
                            <Package className="w-8 h-8 text-slate-400" />
                        </div>
                    </div>
                ) : products.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                            <Package className="w-8 h-8 text-slate-400" />
                        </div>
                        <h2 className="text-lg font-semibold text-slate-800 mb-1">
                            Chưa có sản phẩm nào
                        </h2>
                        <p className="text-slate-500 mb-6">
                            Bắt đầu bằng cách thêm sản phẩm đầu tiên của bạn
                        </p>
                        <button
                            onClick={() => handleOpenModal()}
                            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-lg transition"
                        >
                            <Plus className="w-4 h-4" />
                            Thêm sản phẩm
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
                            >
                                {/* Product Header */}
                                <div className="bg-gradient-to-r from-slate-800 to-slate-700 h-2" />

                                {/* Product Body */}
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-slate-800 truncate mb-2">
                                        {product.name}
                                    </h3>
                                    {product.description && (
                                        <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                                            {product.description}
                                        </p>
                                    )}

                                    {/* Price and Stock */}
                                    <div className="flex gap-4 mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <DollarSign className="w-4 h-4 text-slate-400" />
                                                <span className="text-xs text-slate-500">Giá</span>
                                            </div>
                                            <p className="text-lg font-bold text-slate-800">
                                                ${product.price.toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Box className="w-4 h-4 text-slate-400" />
                                                <span className="text-xs text-slate-500">Kho</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-lg font-bold text-slate-800">
                                                    {product.stock}
                                                </p>
                                                <span
                                                    className={`text-xs font-medium px-2 py-1 rounded-full ${product.stock > 0
                                                        ? 'bg-green-50 text-green-700'
                                                        : 'bg-red-50 text-red-700'
                                                        }`}
                                                >
                                                    {product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleOpenModal(product)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-3 rounded-lg transition"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            Sửa
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            disabled={deleting === product.id}
                                            className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 disabled:opacity-60 text-red-600 font-medium py-2 px-3 rounded-lg transition"
                                        >
                                            {deleting === product.id ? (
                                                <span className="inline-block w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4" />
                                            )}
                                            {deleting === product.id ? 'Xóa...' : 'Xóa'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <ProductModal
                    product={editingProduct}
                    onClose={handleCloseModal}
                    onSaved={handleProductSaved}
                />
            )}
        </div>
    );
}
