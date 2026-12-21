import React from 'react';

/**
 * The IYANEXT logo: the eagle and the wordmark.
 * - idPrefix keeps gradient ids unique when the logo appears more than once on a page.
 * - wordmark is the colour of the letters: navy on light backgrounds, white on dark ones.
 * - wingRef lets the menu animate the left wing.
 */
export default function Logo({ width = 154, idPrefix = 'nl', wordmark = '#021b38', wingRef }) {
  return (
    <svg viewBox="94 202 1362 424" width={width} height={Math.round((width * 424) / 1362)} aria-hidden="true" style={{ flex: "none", display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={`${idPrefix}-blue`} x1="0%" y1="40%" x2="95%" y2="60%">
          <stop offset="0%" stopColor="#00e8c5" />
          <stop offset="26%" stopColor="#00c9be" />
          <stop offset="52%" stopColor="#008ac0" />
          <stop offset="77%" stopColor="#004598" />
          <stop offset="100%" stopColor="#002a71" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-crest`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#00b7ca" />
          <stop offset="100%" stopColor="#0041ad" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-face`} x1="0%" y1="70%" x2="65%" y2="35%">
          <stop offset="0%" stopColor="#00dfbd" />
          <stop offset="100%" stopColor="#003c8a" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-feather`} x1="6%" y1="24%" x2="90%" y2="66%">
          <stop offset="0%" stopColor="#00d6bc" />
          <stop offset="27%" stopColor="#00b0b2" />
          <stop offset="65%" stopColor="#0060aa" />
          <stop offset="100%" stopColor="#002063" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-head`} x1="0%" y1="60%" x2="83%" y2="38%">
          <stop offset="0%" stopColor="#00dfc3" />
          <stop offset="29%" stopColor="#009cbb" />
          <stop offset="62%" stopColor="#0056a3" />
          <stop offset="100%" stopColor="#003181" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ocean`} x1="0%" y1="40%" x2="97%" y2="60%">
          <stop offset="0%" stopColor="#00e5c6" />
          <stop offset="24%" stopColor="#00baaf" />
          <stop offset="60%" stopColor="#0066b0" />
          <stop offset="100%" stopColor="#002464" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-orbit`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#00b4ac" />
          <stop offset="100%" stopColor="#0096aa" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-plum`} x1="14%" y1="101%" x2="81%" y2="25%">
          <stop offset="0%" stopColor="#9828cb" />
          <stop offset="53%" stopColor="#2f43b7" />
          <stop offset="100%" stopColor="#002771" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-shine`} x1="50%" y1="10%" x2="36%" y2="93%">
          <stop offset="0%" stopColor="#0057b4" />
          <stop offset="44%" stopColor="#00a5d7" />
          <stop offset="100%" stopColor="#003786" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-slash`} x1="50%" y1="0%" x2="42%" y2="100%">
          <stop offset="0%" stopColor="#00e8c6" />
          <stop offset="100%" stopColor="#0067a8" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-stem`} x1="55%" y1="0%" x2="40%" y2="100%">
          <stop offset="0%" stopColor="#0053b2" />
          <stop offset="49%" stopColor="#007bc5" />
          <stop offset="100%" stopColor="#002d79" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tail`} x1="0%" y1="72%" x2="91%" y2="33%">
          <stop offset="0%" stopColor="#00a6bd" />
          <stop offset="46%" stopColor="#0086be" />
          <stop offset="100%" stopColor="#00286f" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-violet`} x1="19%" y1="100%" x2="77%" y2="31%">
          <stop offset="0%" stopColor="#af23de" />
          <stop offset="49%" stopColor="#4830b7" />
          <stop offset="100%" stopColor="#00317f" />
        </linearGradient>
      </defs>
      <g ref={wingRef} style={{ transformBox: "view-box", transformOrigin: "382px 452px" }}>
        <path fill={`url(#${idPrefix}-ocean)`} fillRule="evenodd" d="M110 210C138 326 361 315 385.5 426L378 457C331 354 61 474 110 210Z" />
        <path fill={`url(#${idPrefix}-blue)`} fillRule="evenodd" d="M110 210C134 311 356 320 385.5 426L380 446C354 361 103 428 110 210Z" />
        <path fill="#0065ba" fillRule="evenodd" d="M267 328C337 355 376 383 385.5 426L381 445C373 395 330 358 267 328Z" />
        <path fill={`url(#${idPrefix}-feather)`} fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5L354 556Q354 546 350 527C335 541 320 574 276 577.5Q254 577 234 566C290 557 306 505 357 490C296 493 237 594 162 502.5C225 517 285 452 350 466C292 445 244 497 174 474C129 459 109 423 102.5 377Z" />
        <path fill={`url(#${idPrefix}-blue)`} fillRule="evenodd" d="M102.5 377C163 452 347 375 373.5 476.5C305 409 199 515 102.5 377Z" />
        <path fill={`url(#${idPrefix}-tail)`} fillRule="evenodd" d="M162 502.5C225 517 285 452 350 466L373 477L370 492C292 470 272 555 162 502.5Z" />
        <path fill={`url(#${idPrefix}-violet)`} fillRule="evenodd" d="M234 566C290 557 306 505 357 490L350 527C335 541 320 574 276 577.5Q254 577 234 566Z" />
        <path fill={`url(#${idPrefix}-plum)`} fillRule="evenodd" d="M234 566C290 557 306 505 357 490C331 539 277 582 234 566Z" />
      </g>
      <path fill={`url(#${idPrefix}-head)`} fillRule="evenodd" d="M351 355C382 356 398 340 417 331Q395 332 380 322Q398 324 436 317L413 312C453 302 499 300 511 324C523 327 532 328 537 340Q541 349 537 359.5C530 340 469 350 439.5 397.5L397 412Q388 375 351 355ZM457 318C467 319 476 320 480 325Q488 331 505 325C491 317 479 317 457 318Z" />
      <path fill={`url(#${idPrefix}-face)`} fillRule="evenodd" d="M351 355C420 367 435 314 522 346C449 336 416 383 397 412Q388 375 351 355Z" />
      <path fill={`url(#${idPrefix}-crest)`} fillRule="evenodd" d="M413 312C453 302 499 300 511 324L505 325C491 317 479 317 457 318L436 317Z" />
      <path fill={`url(#${idPrefix}-stem)`} fillRule="evenodd" d="M400 426.5L482 399.5Q466 417 461 439L418 616H348.5Q358 597 361 585Z" />
      <path fill={`url(#${idPrefix}-shine)`} fillRule="evenodd" d="M400 426.5L482 399.5Q450 407 417 507Q402 565 381 609L348.5 616Q358 597 361 585Z" />
      <path fill={wordmark} fillRule="evenodd" d="M471.8 457.3H519.6L552.8 514L605 457L652.8 456.8L567.5 545L555 606.5H512.5L525.4 545ZM586.7 606.5L681.5 456.9H723.7L763.4 606.5H721L713.3 571H650.5L630 606.5ZM666.2 543.6H707L695.8 492.4Z" />
      <path fill={wordmark} fillRule="evenodd" d="M770.2 606.5L796 456.6H830L888.7 551L904.6 456.4H942L915.8 606.5H881L823.2 512L807.3 606.5Z" />
      <path fill={wordmark} fillRule="evenodd" d="M938.9 606.5L964.4 456.3L1077.4 455.8L1072.4 485.4H997.3L992.4 514.5H1063.2L1058.3 543.7H987.8L982.6 575.8H1061.1L1055.6 606.5Z" />
      <path fill={wordmark} fillRule="evenodd" d="M1086.5 455.8H1131.8L1159.5 494.5L1134 521ZM1161.4 560L1187.5 533.6L1240 606.5H1194Z" />
      <path fill={`url(#${idPrefix}-slash)`} fillRule="evenodd" d="M1061.3 606.5L1206 455.6L1252 455.3L1107 606.5Z" />
      <path fill={wordmark} fillRule="evenodd" d="M1240.4 484.9L1267.3 455.2L1380.5 454.8L1376 484.6H1329L1309.7 606.5H1270.8L1290.6 484.8Z" />
      <path fill={`url(#${idPrefix}-orbit)`} fillRule="evenodd" d="M1128 444Q1220 390 1294 374.6L1307.5 380.6Q1223 395 1128 444ZM1303 372C1326 368 1326 367 1331 342.5C1335 367 1335 367 1358.5 372C1335 378 1335 377 1331 402C1326 378 1327 378 1303 372ZM1359.5 367C1478 361 1465 435 1364 506C1439 441 1460 378 1359 377L1370 372Z" />
    </svg>
  );
}
