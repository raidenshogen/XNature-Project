import React from 'react';
import './Nature.css';

function Nature() {
  return (
    <>
      <h1 id="nature" className='title'>Nature Landscapes</h1>
      <div className="natureimgs">
        <figure>
          <img 
            className="natureimg" 
            src="https://www.travoh.com/wp-content/uploads/2022/04/The-Fantastical-Zhangjiajie-National-Forest-Park-In-Hunan-Province-China.jpg" 
            alt="Zhangjiajie National Forest Park"
          />
          <figcaption>
            <h3 className="name">Zhangjiajie National Forest Park</h3>
            <p className="location">Hunan Province, China</p>
            <p className="description">
              3,000+ towering quartzite sandstone pillars that inspired the "Hallelujah Mountains" in Avatar.
            </p>
          </figcaption>
        </figure>

        <figure>
          <img 
            className="natureimg" 
            src="https://cdn.audleytravel.com/1400/999/60/15975667-plitvice-lakes-national-park-croatia.jpg" 
            alt="Plitvice Lakes"
          />
          <figcaption>
            <h3 className="name">Plitvice Lakes</h3>
            <p className="location">Lika-Senj County, Croatia</p>
            <p className="description">
              UNESCO World Heritage Site with 16 interconnected turquoise lakes and travertine waterfalls.
            </p>
          </figcaption>
        </figure>

        <figure>
          <img 
            className="natureimg" 
            src="https://www.fodors.com/wp-content/uploads/2018/09/Hero_GrandCanyon101_Hero_shutterstock_197685827.jpg" 
            alt="Grand Canyon"
          />
          <figcaption>
            <h3 className="name">Grand Canyon</h3>
            <p className="location">Arizona, USA</p>
            <p className="description">
              446 km-long canyon revealing 2 billion years of geological history through layered red rock formations.
            </p>
          </figcaption>
        </figure>

        <figure>
          <img 
            className="natureimg" 
            src="https://wallpaperaccess.com/full/2594728.jpg" 
            alt="Salar de Uyuni"
          />
          <figcaption>
            <h3 className="name">Salar de Uyuni</h3>
            <p className="location">Daniel Campos Province, Bolivia</p>
            <p className="description">
              World's largest salt flat (10,582 km²) creating surreal mirror effects during rainy season.
            </p>
          </figcaption>
        </figure>

        <figure>
          <img 
            className="natureimg" 
            src="http://blog.via.com/wp-content/uploads/2017/03/Vatnajokull-Glacier-Cave-Iceland.jpg" 
            alt="Vatnajökull Glacier"
          />
          <figcaption>
            <h3 className="name">Vatnajökull Glacier</h3>
            <p className="location">Southeast Iceland</p>
            <p className="description">
              Europe's largest glacier (8,100 km²) with ice caves and active volcanoes.
            </p>
          </figcaption>
        </figure>

        <figure>
          <img 
            className="natureimg" 
            src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/5d/15/85/il-fiordo-di-geirangerfjord.jpg?w=1200&h=1200&s=1" 
            alt="Geirangerfjord"
          />
          <figcaption>
            <h3 className="name">Geirangerfjord</h3>
            <p className="location">Møre og Romsdal, Norway</p>
            <p className="description">
              UNESCO-listed fjord with 1,500m cliffs, Seven Sisters waterfalls, and emerald waters.
            </p>
          </figcaption>
        </figure>
      </div>
    </>
  );
}

export default Nature;