import logo from './logo.svg';
// import './App.css';
import { Component } from 'react';
import React from 'react';
import HomePage from './components/pages/homepage/homepage.component';
import { Route, Routes } from 'react-router-dom';
import Shop from './components/pages/shop/shop.component.jsx';
import './App.css';
import { Button } from "@/components/ui/button";
import  Header  from './components/layouts/header'
import SignIn from './components/pages/signin/signin';
import DropDown from './components/drop-down/dropdown.component';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


class App extends React.Component{ 
  render(){
     

    return (
      <>
      <Header/>
    
      <div className="h-30">

        </div>
      <div className='bg-gray-100 h-40'>
        <DropDown/>
      </div>

      <div className="px-10 py-3 mb-4  max-w-900 mx-auto sm:max-w-300 App px-5 bg-gray-100 rounded-lg border-1 border-gray-300 shadow-lg">
        

<DropdownMenu>
      <DropdownMenuTrigger className="border rounded-md px-4 py-2">
  Open
</DropdownMenuTrigger>
      <DropdownMenuContent className="w-40" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>Team</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Email</DropdownMenuItem>
                <DropdownMenuItem>Message</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>More...</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuItem>
            New Team
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>GitHub</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuItem disabled>API</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Log out
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>

        <Routes>
        <Route exact path='/' Component={HomePage} />
        <Route path='/shop' Component={Shop} />
        <Route path='/signin' Component={SignIn}/>
        </Routes>
      </div>
      </>
    );
  }
}


export default App;
