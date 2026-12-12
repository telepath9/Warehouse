//OUTLET è l'object che viene rimpiazzato dal content della mia root (in particolare il child della parent route o niente se non c'è nessuna child route)
/*export const Root = createRootRoute({
    component: () => <Outlet/>,
});*/


//⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪⚪
// [1] This is the entry point (root) for all other routes. 
// The code in this file will wrap all other routes (che si trovano in /dir) in the application.

import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
//import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import styles from "./__root.module.css"

// function expression syntax

//[2] il ROOT component viene renderizzato a prescindere dalla route in quale ci troviamo
const RootLayout = () => (
  <>
    <div className="p-2 flex gap-2">
      <Link to="/" style={{color: "white"}} className="[&.active]:font-bold">
        Home
      </Link>
      {" "}
      <Link to="/about" style={{color: "white"}} className="[&.active]:font-bold">
        About
      </Link>
      {" "}
      <Link to="/storage" style={{color: "white"}}>
        Storage
      </Link>
    </div>
    <hr />
    <Outlet /> {/*🔴🔴🔴🔴 [3] Outlet component è dove le routes verranno renderizzate. Quindi cambia in base alla route in cui mi trovo*/}
    {/*<TanStackRouterDevtools /> */}

  {/*Idea per usare useEffect: un <p> che mostra il numero di food nel DB. ogni volta che apro /index, useEffec runna e checka 
  il numero di food presenti nel DB */}


    <div className={styles.footer}>
      <p><b>Made by telepath</b></p>
    </div>
  </>
)

/*🔴🔴🔴🔴Questo (__root.tsx) è l'unico file in cui verrà chiamata "createRootRoute()". Questo
  perchè sarà l'unica root route che avrò*/
export const Route = createRootRoute({ 
  component: RootLayout 
});

/*
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}*/