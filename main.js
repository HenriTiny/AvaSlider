
import AvaSlider from "./avaslider/AvaSlider.js";

const layout = [
    [
        { active: 0 },
        { active: 1 },
        { active: 0 }
    ],
    [
        { active: 1 },
        { active: 1, start: 1 },
        { active: 1 }
    ],
    [
        { active: 0 },
        { active: 1 },
        { active: 0 }
    ]
];

new AvaSlider("#mySlider", {
    layout,
    navigation: true,
    minimap: true
});
