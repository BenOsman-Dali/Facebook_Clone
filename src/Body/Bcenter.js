import React from 'react';
import './Bcenter.css';
import Reel from './Reel';
import PostSender from './PostSender';
import Post from './Post';
function Bcenter(){
    return (
        <div className='bcenter'>
            <Reel/>
            <PostSender/>
            <Post
                profilePic="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/323913454_1894702944217802_5984545041310218014_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=zz6ipyOajf0Q7kNvwHtxt7a&_nc_oc=Adq40pGglzP9diwdh0n0avdLRfIPKLCWBitgoLCooT2T-nwLqsnPgUP8eLSwH26juE_lAHoEtia5jcttl2nj7p-h&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=_X7lys75NLbjAW4y9JoMQQ&_nc_ss=7a3a8&oh=00_Af1js4wzbi9ne7kl5p3bPDfsBks9Zt4TkyFSyusz3tl4jQ&oe=69E93943"
                message="Hello, world!"
                timestamp="Just now"
                username="Clamoroso"
                image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ52v3vK5ap7anvJY32fXs6LbFZIdC1660D_w&s"
            />
            <Post
                profilePic="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/325732092_8441498905920735_1436786576702204125_n.png?_nc_cat=1&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=xfzUljvRe-0Q7kNvwHedwP9&_nc_oc=AdocLf3zqbX0uHqTQvX0FgtQ3tsrjbf_SX6-b4Q5_b8mgwH1sNAltdUPiVVNgDCkVG9pbiL-8DeqxPHXl-ou7j4i&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=PWoEosdSlEywhADM-0D5nQ&_nc_ss=7a3a8&oh=00_Af09eQcVrL9GUp-7nP7a3M-V-YvuVjkV_d8JifiZ1Kq2yQ&oe=69E94DE5"
                message="Michael Olise always wears boots that match the team’s colors.
                I don’t know why, but it’s satisfying 😂🔥"
                timestamp="2 hours ago"
                username="The Football Arena"
                image="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/673961138_1000853888957921_4242389889646963026_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=cb7xQgkiayYQ7kNvwFTekHf&_nc_oc=AdoPWkTQi9A1b1zHg2bYxHdU1R9SHatiKNwdcz_5aXrrCOTDoOJNNZgJu6pULwXI2UI76tG-ekYyxQrRjwRP3bDT&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=ljLR53IQuHkwJVMrTKgszA&_nc_ss=7a3a8&oh=00_Af2GbR8-Ctay5dH3xmpMGP95n1NCzHb6DpHOpeEmibc1og&oe=69E93073"
            />
            <Post
                profilePic="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/472532734_4035136036719123_8524074470863431115_n.jpg?_nc_cat=1&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=6El4yhRAO5IQ7kNvwGiJSat&_nc_oc=AdrfJtpQ4n2JwKqOPt7TbwvqFxOy6FyGj-1OJfrgJQpGMK6rHbbCmzHsoo5_nB9oqJOIO1Cf1OVXzUJFT34ncsIZ&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=qIJWK9LaWfXZljqgQ5C0GA&_nc_ss=7a3a8&oh=00_Af1sFn5-xX5WT3LIfCl3dj18wYEHg-2bL9WUM_bkgghl_w&oe=69E93FA8"
                message="صلوا عليه 🖤"
                timestamp="9h"
                username="عبدالحميد فراج - Abdelhamied Farrag"
                image="https://scontent.ftun1-2.fna.fbcdn.net/v/t39.30808-6/673425324_122148991280725263_7609958434172985538_n.jpg?_nc_cat=1&ccb=1-7&_nc_sid=7b2446&_nc_ohc=IlBw0oWoghQQ7kNvwG7BaEo&_nc_oc=AdqcK628H-QhqEcJFWcq6Ikd_2mLeRhQ50LDzas1UoLwf4C5hwGaSxuex2wqVLoEO0Paa7IK4Q9Cz1NCuPQ_ulRT&_nc_zt=23&_nc_ht=scontent.ftun1-2.fna&_nc_gid=xDau4kV95Ivchf4_Jv5PaQ&_nc_ss=7a3a8&oh=00_Af01YkzHngViFynIc_fzWqoC1ILGSssWmwWWI6NgQyt2Pw&oe=69E937EA"
            />
        </div>
    )
}
export default Bcenter;
