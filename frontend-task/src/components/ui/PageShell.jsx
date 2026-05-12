import { cn } from '../../utils/cn.js'
import {
  PAGE_SHELL_CLASS,
  PAGE_SHELL_CLASS_TALL_TOP,
} from '../../constants/layout.js'

/**
 * Consistent outer vertical rhythm for pages under the main chrome.
 * @param {'default' | 'tallTop'} [variant]
 */
export function PageShell({ children, className, variant = 'default' }) {
  const shell =
    variant === 'tallTop' ? PAGE_SHELL_CLASS_TALL_TOP : PAGE_SHELL_CLASS
  return <div className={cn(shell, className)}>{children}</div>
}
