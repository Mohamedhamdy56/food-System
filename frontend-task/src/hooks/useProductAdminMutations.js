import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useProductAdminMutations() {
  const { t } = useTranslation()
  const qc = useQueryClient()

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['admin', 'products'] })
    qc.invalidateQueries({ queryKey: queryKeys.catalog.menu })
    qc.invalidateQueries({ queryKey: queryKeys.catalog.featured })
    qc.invalidateQueries({ queryKey: queryKeys.catalog.categories })
  }

  const createProduct = useMutation({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post('/products', payload)
      return data?.data ?? data
    },
    onSuccess: () => {
      invalidate()
      toast.success(t('admin.productCreated'))
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('admin.productSaveError')
      )
    },
  })

  const updateProduct = useMutation({
    mutationFn: async ({ id, ...payload }) => {
      const { data } = await apiClient.patch(`/products/${id}`, payload)
      return data?.data ?? data
    },
    onSuccess: () => {
      invalidate()
      toast.success(t('admin.productUpdated'))
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('admin.productSaveError')
      )
    },
  })

  const deleteProduct = useMutation({
    mutationFn: async (id) => {
      await apiClient.delete(`/products/${id}`)
    },
    onSuccess: () => {
      invalidate()
      toast.success(t('admin.productDeleted'))
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('admin.productDeleteError')
      )
    },
  })

  const uploadProductImage = useMutation({
    mutationFn: async ({ productId, file }) => {
      const fd = new FormData()
      fd.append('image', file)
      const { data } = await apiClient.post(`/products/${productId}/image`, fd, {
        transformRequest: [
          (body, headers) => {
            if (body instanceof FormData) {
              if (headers && typeof headers.delete === 'function') {
                headers.delete('Content-Type')
              } else if (headers) {
                delete headers['Content-Type']
              }
            }
            return body
          },
        ],
      })
      return data?.data ?? data
    },
    onSuccess: () => {
      invalidate()
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('admin.imageUploadError')
      )
    },
  })

  return { createProduct, updateProduct, deleteProduct, uploadProductImage }
}
