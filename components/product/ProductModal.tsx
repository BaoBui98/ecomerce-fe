import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Loader } from 'lucide-react';


interface Product {
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    created_at: string;
}

interface ProductFormValues {
    name: string;
    description: string;
    price: number;
    stock: number;
}

interface ProductModalProps {
    product: Product | null;
    onClose: () => void;
    onSaved: () => void;
}

export default function ProductModal({
    product,
    onClose,
    onSaved,
}: ProductModalProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ProductFormValues>({
        defaultValues: {
            name: product?.name || 'iPhone 15 Pro',
            description:
                product?.description || 'Điện thoại thông minh cao cấp từ Apple',
            price: product?.price || 999.99,
            stock: product?.stock || 100,
        },
    });

    useEffect(() => {
        reset({
            name: product?.name || 'iPhone 15 Pro',
            description:
                product?.description || 'Điện thoại thông minh cao cấp từ Apple',
            price: product?.price || 999.99,
            stock: product?.stock || 100,
        });
    }, [product, reset]);

    const onSubmit = async (data: ProductFormValues) => {

    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-auto">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">
                        {product ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}
                    </h2>
                    <button
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="text-white hover:bg-white/10 p-1 rounded transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                            Tên sản phẩm
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="iPhone 15 Pro"
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.name
                                    ? 'border-red-400 bg-red-50'
                                    : 'border-slate-200 bg-slate-50'
                                }`}
                            {...register('name', {
                                required: 'Tên sản phẩm là bắt buộc',
                                minLength: {
                                    value: 2,
                                    message: 'Tên phải có ít nhất 2 ký tự',
                                },
                            })}
                        />
                        {errors.name && (
                            <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            htmlFor="description"
                            className="block text-sm font-medium text-slate-700 mb-1.5"
                        >
                            Mô tả
                        </label>
                        <textarea
                            id="description"
                            placeholder="Điện thoại thông minh cao cấp từ Apple"
                            rows={3}
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 resize-none ${errors.description
                                    ? 'border-red-400 bg-red-50'
                                    : 'border-slate-200 bg-slate-50'
                                }`}
                            {...register('description', {
                                minLength: {
                                    value: 2,
                                    message: 'Mô tả phải có ít nhất 2 ký tự',
                                },
                            })}
                        />
                        {errors.description && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Price */}
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1.5">
                            Giá (USD)
                        </label>
                        <input
                            id="price"
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="999.99"
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.price
                                    ? 'border-red-400 bg-red-50'
                                    : 'border-slate-200 bg-slate-50'
                                }`}
                            {...register('price', {
                                required: 'Giá là bắt buộc',
                                min: {
                                    value: 0,
                                    message: 'Giá phải lớn hơn 0',
                                },
                            })}
                        />
                        {errors.price && (
                            <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>
                        )}
                    </div>

                    {/* Stock */}
                    <div>
                        <label htmlFor="stock" className="block text-sm font-medium text-slate-700 mb-1.5">
                            Số lượng kho
                        </label>
                        <input
                            id="stock"
                            type="number"
                            min="0"
                            placeholder="100"
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.stock
                                    ? 'border-red-400 bg-red-50'
                                    : 'border-slate-200 bg-slate-50'
                                }`}
                            {...register('stock', {
                                required: 'Số lượng kho là bắt buộc',
                                min: {
                                    value: 0,
                                    message: 'Số lượng không thể âm',
                                },
                            })}
                        />
                        {errors.stock && (
                            <p className="mt-1 text-xs text-red-500">{errors.stock.message}</p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="flex-1 px-4 py-2.5 text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 font-medium rounded-lg transition"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-60 text-white font-medium rounded-lg transition"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader className="w-4 h-4 animate-spin" />
                                    Đang lưu...
                                </>
                            ) : (
                                product ? 'Cập nhật' : 'Thêm sản phẩm'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
