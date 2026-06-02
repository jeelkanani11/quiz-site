// import React, { useEffect, useRef } from 'react'

// function Adsense({ slot }) {
// //     useEffect(() => {
// //     try {
// //       if (window.adsbygoogle) {
// //         window.adsbygoogle.push({});
// //       }
// //     } catch (e) {
// //       console.log("Adsense Error:", e);
// //     }
// //   }, [slot]);

//  const adRef = useRef(null);

//   useEffect(() => {

//     try {

//       if (adRef.current && !adRef.current.getAttribute("data-adsbygoogle-status")) {
//         (window.adsbygoogle = window.adsbygoogle || []).push({});
//       }

//     } catch (e) {
//       console.log("Adsense Error:", e);
//     }

//   }, []);
//   return (
//     <>
//        <ins
//        ref={adRef}
//       className="adsbygoogle"
//        style={{ display: "block" }}
//       data-ad-client="ca-pub-3940256099942544"
//        data-ad-slot={slot}
//        data-ad-format="auto"
//       data-full-width-responsive="true"
//     ></ins>
//     </>
//   )
// }

// export default Adsense
