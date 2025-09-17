import { Dialog, Transition } from '@headlessui/react'
import {
  AcademicCapIcon,
  ChartBarIcon,
  DocumentTextIcon,
  EyeIcon,
  InboxIcon,
  PaintBrushIcon,
  PaperAirplaneIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { Fragment, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'
import { ThemeToggle } from '@/components/theme'

const navigation = [
  { name: 'VISÃO GERAL', href: '/visao-geral', icon: EyeIcon },
  { name: 'ACHE SEU PINTOR', href: '/ache-seu-pintor', icon: PaintBrushIcon },
  { name: 'SW PRO CURSOS', href: '/cursos', icon: AcademicCapIcon },
  { name: 'RESCATES', href: '/rescates', icon: DocumentTextIcon },
  { name: 'NOTAS ENVIADAS', href: '/notas', icon: PaperAirplaneIcon },
  { name: 'COMPARATIVOS', href: '/comparativos', icon: ChartBarIcon },
  { name: 'RECIÃO', href: '/reciao', icon: InboxIcon },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

interface SidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  collapsed?: boolean
}

export function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  collapsed = false,
}: SidebarProps) {
  const location = useLocation()
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [touchStart, setTouchStart] = useState<number>(0)
  const [touchEnd, setTouchEnd] = useState<number>(0)

  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance

    if (isLeftSwipe) {
      setSidebarOpen(false)
    }
  }

  return (
    <>
      {}
      <Transition.Root show={sidebarOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50 lg:hidden"
          onClose={setSidebarOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/80" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel
                className="relative mr-16 flex w-full max-w-xs flex-1"
                ref={sidebarRef}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="sr-only">Fechar sidebar</span>
                      <XMarkIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </Transition.Child>
                <div className="flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4 relative bg-sherwin-blue dark:bg-gradient-to-b dark:from-gray-900 dark:to-gray-800">
                  <div className="absolute inset-0 bg-gradient-to-b from-sherwin-blue to-sherwin-blue-dark dark:from-gray-900 dark:to-gray-800"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-30"></div>
                  {}
                  <div className="absolute top-4 right-2 w-1 h-8 bg-white/30 rounded-full lg:hidden"></div>
                  <div className="relative z-10">
                    <div className="flex h-28 shrink-0 items-center justify-center pt-6 mb-6">
                      <div className="p-3 transition-all duration-300 hover:scale-105">
                        <img
                          src={logoSwDark}
                          alt="Sherwin Williams PRO"
                          className="h-24 w-auto"
                        />
                      </div>
                    </div>
                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          <ul role="list" className="-mx-2 space-y-1">
                            {navigation.map((item) => (
                              <li key={item.name}>
                                <Link
                                  to={item.href}
                                  className={classNames(
                                    location.pathname === item.href
                                      ? 'bg-white/20 text-white border-l-4 border-white shadow-lg transform scale-105 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-300'
                                      : 'text-white/80 hover:text-white hover:bg-white/15 hover:shadow-md hover:transform hover:scale-102 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-700/50',
                                    'group flex gap-x-3 rounded-lg p-3 text-xs leading-6 font-medium transition-all duration-300 ease-in-out hover:translate-x-1'
                                  )}
                                >
                                  <item.icon
                                    className="h-5 w-5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                        <li className="mt-auto">
                   <div className={`flex ${collapsed ? 'justify-center' : 'items-center justify-between'} border-t border-white/20 dark:border-gray-600 pt-4`}>
                     {!collapsed && (
                       <span className="text-sm text-white/80 dark:text-gray-300">
                         Tema
                       </span>
                     )}
                     <ThemeToggle />
                   </div>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {}
      <div
        className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ${collapsed ? 'lg:w-20' : 'lg:w-72'}`}
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4 relative bg-sherwin-blue dark:bg-gradient-to-b dark:from-gray-900 dark:to-gray-800">
          <div className="absolute inset-0 bg-gradient-to-b from-sherwin-blue to-sherwin-blue-dark dark:from-gray-900 dark:to-gray-800"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-30"></div>
          <div className="relative z-10">
          <div className={`flex shrink-0 items-center justify-center pt-6 mb-6 transition-all duration-300 overflow-hidden ${collapsed ? 'h-0 opacity-0 -translate-y-4' : 'h-28 opacity-100 translate-y-0'}`}>
            <div className="p-3 transition-all duration-300 hover:scale-105">
              <img
                src={logoSwDark}
                alt="Sherwin Williams PRO"
                className="h-24 w-auto transition-all duration-300"
              />
            </div>
          </div>
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                  <ul role="list" className="-mx-2 space-y-1">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          className={classNames(
                            location.pathname === item.href
                              ? 'bg-white/20 text-white border-l-4 border-white shadow-lg transform scale-105 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-300'
                              : 'text-white/80 hover:text-white hover:bg-white/15 hover:shadow-md hover:transform hover:scale-102 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-700/50',
                            'group flex gap-x-3 rounded-lg p-3 text-xs leading-6 font-medium transition-all duration-300 ease-in-out hover:translate-x-1'
                          )}
                        >
                          <item.icon
                            className="h-5 w-5 shrink-0"
                            aria-hidden="true"
                          />
                          {!collapsed && (
                            <span className="transition-opacity duration-300">
                              {item.name}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="mt-auto">
                   <div className={`flex ${collapsed ? 'justify-center' : 'items-center justify-between'} border-t border-white/20 dark:border-gray-600 pt-4`}>
                     {!collapsed && (
                       <span className="text-sm text-white/80 dark:text-gray-300">
                         Tema
                       </span>
                     )}
                     <ThemeToggle />
                   </div>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
