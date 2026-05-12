import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button.jsx'
import { Input } from '../ui/Input.jsx'
import { cn } from '../../utils/cn.js'

const emptyForm = {
  name: '',
  arabicName: '',
  description: '',
  arabicDescription: '',
  image: '',
  price: '',
  stock: '',
  category: '',
  featured: false,
}

export function ProductFormModal({
  open,
  onClose,
  categories = [],
  initialProduct,
  onSubmit,
  isSubmitting,
}) {
  const { t } = useTranslation()
  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const previewRevokeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setImageFile(null)
    if (previewRevokeRef.current) {
      URL.revokeObjectURL(previewRevokeRef.current)
      previewRevokeRef.current = null
    }
    setPreviewUrl(null)
    if (initialProduct) {
      const c = initialProduct.category
      const catId = typeof c === 'object' && c?._id ? c._id : (c ?? '')
      setForm({
        name: initialProduct.name ?? '',
        arabicName: initialProduct.arabicName ?? '',
        description: initialProduct.description ?? '',
        arabicDescription: initialProduct.arabicDescription ?? '',
        image: initialProduct.image ?? '',
        price: String(initialProduct.price ?? ''),
        stock: String(initialProduct.stock ?? ''),
        category: String(catId ?? ''),
        featured: Boolean(initialProduct.featured),
      })
    } else {
      setForm(emptyForm)
    }
  }, [open, initialProduct])

  useEffect(() => {
    return () => {
      if (previewRevokeRef.current) {
        URL.revokeObjectURL(previewRevokeRef.current)
      }
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      name: form.name.trim(),
      arabicName: form.arabicName.trim(),
      description: form.description.trim() || undefined,
      arabicDescription: form.arabicDescription.trim() || undefined,
      image: form.image.trim() || undefined,
      price: Number(form.price),
      stock: Number.parseInt(form.stock, 10),
      category: form.category,
      featured: form.featured,
    }
    if (initialProduct?._id) {
      onSubmit({ id: initialProduct._id, ...payload }, imageFile)
    } else {
      onSubmit(payload, imageFile)
    }
  }

  const displayPreview = previewUrl || (form.image.trim() ? form.image.trim() : null)

  const onImageFileChange = (e) => {
    const file = e.target.files?.[0]
    if (previewRevokeRef.current) {
      URL.revokeObjectURL(previewRevokeRef.current)
      previewRevokeRef.current = null
    }
    setPreviewUrl(null)
    if (!file) {
      setImageFile(null)
      return
    }
    setImageFile(file)
    const url = URL.createObjectURL(file)
    previewRevokeRef.current = url
    setPreviewUrl(url)
  }

  const selectBase =
    'w-full rounded-[var(--radius-input)] border border-gray-200 bg-white px-4 py-3 text-gray-dark transition-[box-shadow,border-color] duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25'

  const portalTarget =
    typeof document !== 'undefined' ? document.body : null

  if (!portalTarget) return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={t('admin.close')}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={isSubmitting ? undefined : onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-form-title"
            className={cn(
              'relative max-h-[min(92vh,840px)] w-[min(100%,520px)] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5'
            )}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="product-form-title"
                  className="text-xl font-extrabold text-zinc-900"
                >
                  {initialProduct ? t('admin.editProduct') : t('admin.newProduct')}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {t('admin.productFormHint')}
                </p>
              </div>
              <button
                type="button"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
                onClick={onClose}
                disabled={isSubmitting}
              >
                <FiX className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label={t('admin.fieldName')}
                name="name"
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                required
              />
              <Input
                label={t('admin.fieldArabicName')}
                name="arabicName"
                value={form.arabicName}
                onChange={(e) =>
                  setForm((s) => ({ ...s, arabicName: e.target.value }))
                }
                required
                dir="rtl"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label={t('admin.fieldPrice')}
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, price: e.target.value }))
                  }
                  required
                />
                <Input
                  label={t('admin.fieldStock')}
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, stock: e.target.value }))
                  }
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-secondary"
                >
                  {t('admin.fieldCategory')}
                </label>
                <select
                  id="category"
                  required
                  className={selectBase}
                  value={form.category}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, category: e.target.value }))
                  }
                >
                  <option value="">{t('admin.selectCategory')}</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label={t('admin.fieldDescription')}
                name="description"
                value={form.description}
                onChange={(e) =>
                  setForm((s) => ({ ...s, description: e.target.value }))
                }
              />
              <Input
                label={t('admin.fieldArabicDescription')}
                name="arabicDescription"
                value={form.arabicDescription}
                onChange={(e) =>
                  setForm((s) => ({ ...s, arabicDescription: e.target.value }))
                }
                dir="rtl"
              />
              <div>
                <label
                  htmlFor="product-image-file"
                  className="mb-2 block text-sm font-semibold text-secondary"
                >
                  {t('admin.fieldImageFile')}
                </label>
                <input
                  id="product-image-file"
                  key={open ? `${initialProduct?._id ?? 'new'}-img` : 'closed'}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  disabled={isSubmitting}
                  onChange={onImageFileChange}
                  className={cn(
                    selectBase,
                    'cursor-pointer text-sm file:me-4 file:rounded-lg file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:text-sm file:font-bold file:text-primary hover:file:bg-primary/15'
                  )}
                />
                <p className="mt-1.5 text-xs text-zinc-500">{t('admin.imageFileHint')}</p>
                {displayPreview ? (
                  <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                    <img
                      src={displayPreview}
                      alt=""
                      className="mx-auto max-h-48 w-auto object-contain"
                    />
                  </div>
                ) : null}
              </div>
              <Input
                label={t('admin.fieldImageUrl')}
                name="image"
                type="url"
                value={form.image}
                onChange={(e) =>
                  setForm((s) => ({ ...s, image: e.target.value }))
                }
                hint={t('admin.imageOptional')}
              />

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, featured: e.target.checked }))
                  }
                  className="mt-1 size-[18px] rounded border-zinc-300 text-primary focus:ring-primary/30"
                />
                <span>
                  <span className="block text-sm font-bold text-secondary">
                    {t('admin.fieldFeatured')}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-500">
                    {t('admin.featuredHint')}
                  </span>
                </span>
              </label>

              <div className="flex flex-wrap justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  {t('admin.cancel')}
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? '…' : t('admin.save')}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    portalTarget
  )
}
