# RMCF design and engineering notes

## Art direction

The client collage sets the direction for the pink façade, slate roofs, dressing-room mouldings, photography and hanging rail. The [colour reference](https://partita-studio.shaurya-ascending.workers.dev/) informed the light paper ground, dark text and warm accents. Burgundy and blush carry the controls. The clock tower and pink flags sit against a blue sky.

The first composition had three large arches. The approved direction for revision was a larger building with actual windows. Six individual portraits now sit in the raised sashes. Their positions are tied to the original 1672 × 941 façade, so a change to that artwork will require recalibration in app.js and style.css.

## Research and decisions

- [Fendi virtual flagship](https://fendi.obsessvr.com/57thstreetflagship-virtualstore/) informed spatial browsing. A directory and paired room buttons keep products reachable without navigating in perspective.
- [Codrops gallery transitions](https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/) informed the move from editorial portraits to separate items. A finite gallery keeps all six looks easy to find.
- [Godly, Build in Amsterdam](https://godly.website/website/build-in-amsterdam-515) and [Awwwards mobile guidelines](https://www.awwwards.com/mobile-excellence-guidelines.pdf) were visual and mobile references. On narrow screens, swiping across the façade keeps windows large enough to tap.
- [GSAP](https://github.com/greensock/GSAP) animates the rail, zoom, product spread and drawer. Reduced motion removes travel.
- [Three.js CSS3D example](https://github.com/mrdoob/three.js/blob/dev/examples/css3d_periodictable.html) informed the perspective scene. DOM displays remain real buttons. The engine loads on entry to Wardrobes. The camera loop rests when motion settles.
- [cannon-es cloth](https://github.com/pmndrs/cannon-es/blob/master/examples/threejs_cloth.html) was considered for deformable garments. Current image cutouts use a damped pendulum at the hanger hook. True fabric contact and folds require garment geometry and material parameters.
- [Lenis](https://github.com/darkroomengineering/lenis) and [Locomotive Scroll](https://github.com/locomotivemtl/locomotive-scroll) were evaluated for camera smoothing. Native scrolling with one interpolated camera avoids a second scroll controller.
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) and [three-stdlib](https://github.com/pmndrs/three-stdlib) were considered. Direct imports of Scene, PerspectiveCamera and CSS3DRenderer keep the static build simple.

## Before retail launch

Replace look0 through look5 and p0 through p15 with approved campaign and isolated product images. The sample catalog uses integer rupee prices and generic sizes. Reconcile every look with the client SKUs, including shoe colours, before enabling orders. Connect stock, server-side pricing, checkout, returns and fulfilment. The current bag is local to each browser.

GitHub Pages can serve the repository from the root of main. The separately hosted preview is a snapshot and does not automatically track changes here.
