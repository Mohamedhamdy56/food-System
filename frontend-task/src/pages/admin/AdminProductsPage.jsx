/* eslint-disable no-constant-binary-expression */
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button.jsx'
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js'
import { useAdminProducts } from '../../hooks/useAdminProducts.js'
import { useCategories } from '../../hooks/useCategories.js'
import { useProductAdminMutations } from '../../hooks/useProductAdminMutations.js'
import { AdminPagination } from '../../components/admin/AdminPagination.jsx'
import { TableSkeleton } from '../../components/admin/AdminSkeletons.jsx'
import { ProductFormModal } from '../../components/admin/ProductFormModal.jsx'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

const PAGE_SIZE = 12

export function AdminProductsPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [lowStockOnly, setLowStockOnly] = useState(false)
  const debouncedSearch = useDebouncedValue(search, 350)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const { data: categoriesRaw } = useCategories()
  const categories = Array.isArray(categoriesRaw) ? categoriesRaw : []

  const filters = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(categoryId ? { category: categoryId } : {}),
      ...(lowStockOnly ? { stockLow: true } : {}),
    }),
    [page, debouncedSearch, categoryId, lowStockOnly]
  )

  const { data, isLoading, isFetching } = useAdminProducts(filters)
  const { createProduct, updateProduct, deleteProduct, uploadProductImage } =
    useProductAdminMutations()

  const items = data?.items ?? []
  const pagination = data?.pagination ?? {}
  const pages = pagination.pages ?? 0
  const total = pagination.total ?? 0

  const submitting =
    createProduct.isPending ||
    updateProduct.isPending ||
    deleteProduct.isPending ||
    uploadProductImage.isPending

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (product) => {
    setEditing(product)
    setModalOpen(true)
  }

  const handleSubmit = async (payload, imageFile) => {
    try {
      if (payload.id) {
        await updateProduct.mutateAsync(payload)
        if (imageFile) {
          await uploadProductImage.mutateAsync({
            productId: payload.id,
            file: imageFile,
          })
        }
        setModalOpen(false)
        setEditing(null)
      } else {
        const created = await createProduct.mutateAsync(payload)
        const newId = created?._id
        if (imageFile && newId) {
          await uploadProductImage.mutateAsync({
            productId: newId,
            file: imageFile,
          })
        }
        setModalOpen(false)
        setEditing(null)
      }
    } catch {
      /* toasts handled by mutations */
    }
  }

  const handleDeleteClick = (product) => {
    setDeleteTarget(product)
  }
  
  const deleteConfirming = deleteProduct.isPending
  
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
  
    try {
      await deleteProduct.mutateAsync(deleteTarget._id)
      setDeleteTarget(null)
    } catch {
      /* handled in mutation */
    }
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            {t('admin.productsTitle')}
          </h1>
          <p className="mt-2 text-zinc-500">{t('admin.productsSubtitle')}</p>
        </div>
        <Button type="button" className="shrink-0 gap-2 rounded-2xl" onClick={openCreate}>
          <FiPlus className="size-5" />
          {t('admin.addProduct')}
        </Button>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-end">
        <div className="relative flex-1">
          <FiSearch className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            placeholder={t('admin.searchProducts')}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="w-full rounded-2xl border border-zinc-200 bg-white py-3 ps-12 pe-4 text-sm font-medium text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value)
              setPage(1)
            }}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">{t('admin.allCategories')}</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 shadow-sm">
            <input
              type="checkbox"
              checked={lowStockOnly}
              onChange={(e) => {
                setLowStockOnly(e.target.checked)
                setPage(1)
              }}
              className="size-4 rounded border-zinc-300 text-primary focus:ring-primary/30"
            />
            {t('admin.lowStockOnly')}
          </label>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={8} cols={5} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="min-w-[860px] w-full text-start text-sm">
              <thead className="bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-4 py-3">{t('admin.table.product')}</th>
                  <th className="px-4 py-3">{t('admin.table.category')}</th>
                  <th className="px-4 py-3">{t('admin.table.price')}</th>
                  <th className="px-4 py-3">{t('admin.table.stock')}</th>
                  <th className="px-4 py-3">{t('admin.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {items.map((p) => {
                  const cat = p.category
                  const catName =
                    typeof cat === 'object' && cat?.name ? cat.name : '—'
                  const price = Number(p.price) || 0
                  const stock = Number(p.stock) ?? 0
                  const low = stock <= 5
                  return (
                    <tr key={p._id} className="hover:bg-zinc-50/80">
                      <td className="px-4 py-3">
                        <p className="font-bold text-zinc-900">{p.name}</p>
                        {p.arabicName ? (
                          <p className="text-xs text-zinc-500" dir="rtl">
                            {p.arabicName}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 text-zinc-700">{catName}</td>
                      <td className="px-4 py-3 tabular-nums font-semibold">
                        {formatPrice(price, locale)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={
                            low
                              ? 'inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900'
                              : 'font-medium tabular-nums text-zinc-800'
                          }
                        >
                          {stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-800 hover:bg-zinc-200"
                            onClick={() => openEdit(p)}
                          >
                            <FiEdit2 className="size-3.5" />
                            {t('admin.edit')}
                          </button>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                            onClick={() => handleDeleteClick(p)}
                            disabled={deleteProduct.isPending}
                          >
                            <FiTrash2 className="size-3.5" />
                            {t('admin.delete')}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {items.length === 0 ? (
            <p className="py-16 text-center text-zinc-500">{t('admin.productsEmpty')}</p>
          ) : null}
          <div className="border-t border-zinc-100 px-4 py-4">
            <AdminPagination
              page={pagination.page ?? page}
              pages={pages}
              total={total}
              limit={pagination.limit ?? PAGE_SIZE}
              onPageChange={setPage}
              disabled={isFetching}
            />
          </div>
        </motion.div>
      )}

      <ProductFormModal
        open={modalOpen}
        onClose={() => {
          if (!submitting) {
            setModalOpen(false)
            setEditing(null)
          }
        }}
        categories={categories}
        initialProduct={editing}
        onSubmit={handleSubmit}
        isSubmitting={submitting}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t('admin.confirmDeleteTitle')}
        message={
          deleteTarget
            ? t('admin.confirmDeleteProduct', {
                name: deleteTarget.name ?? deleteTarget._id,
              })
            : ''
        }
        onClose={() => {
          if (!deleteConfirming) setDeleteTarget(null)
        }}
        onConfirm={handleDeleteConfirm}
        isConfirming={deleteConfirming}
      />
    </div>
  )
}
