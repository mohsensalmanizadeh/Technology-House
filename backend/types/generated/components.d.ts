import type { Schema, Struct } from '@strapi/strapi';

export interface ArticleHomeArticleSection extends Struct.ComponentSchema {
  collectionName: 'components_article_home_article_sections';
  info: {
    displayName: 'home.article-section';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    showAllButton: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface BannerHomePromoBanner extends Struct.ComponentSchema {
  collectionName: 'components_banner_home_promo_banners';
  info: {
    displayName: 'home.promo-banner';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    isActive: Schema.Attribute.Boolean;
    position: Schema.Attribute.Enumeration<['morning']>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface BrandBrand extends Struct.ComponentSchema {
  collectionName: 'components_brand_brands';
  info: {
    displayName: 'brand';
  };
  attributes: {
    brands: Schema.Attribute.Relation<'oneToMany', 'api::dhqshd.dhqshd'>;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface CategoryCategorySection extends Struct.ComponentSchema {
  collectionName: 'components_category_category_sections';
  info: {
    displayName: 'category-section';
  };
  attributes: {
    categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::category.category'
    >;
    showAllButton: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface HomeHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_home_hero_slides';
  info: {
    displayName: 'hero-slide';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    isActive: Schema.Attribute.Boolean;
    sortOrder: Schema.Attribute.Integer;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ProductSourceProductSource extends Struct.ComponentSchema {
  collectionName: 'components_product_source_product_sources';
  info: {
    displayName: 'productSource';
  };
  attributes: {};
}

export interface ProductHomeProductSection extends Struct.ComponentSchema {
  collectionName: 'components_product_home_product_sections';
  info: {
    displayName: 'home.product-section';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    displayType: Schema.Attribute.Enumeration<['- carousel', 'grid']>;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    productSource: Schema.Attribute.Enumeration<
      ['manual', 'latest', 'popular', 'bestSelling']
    >;
    showAllButton: Schema.Attribute.Boolean;
    sortOrder: Schema.Attribute.Integer;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ProductMhswlatPrFrwsh extends Struct.ComponentSchema {
  collectionName: 'components_product_mhswlat_pr_frwsh';
  info: {
    displayName: '\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u067E\u0631 \u0641\u0631\u0648\u0634';
  };
  attributes: {
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'article.home-article-section': ArticleHomeArticleSection;
      'banner.home-promo-banner': BannerHomePromoBanner;
      'brand.brand': BrandBrand;
      'category.category-section': CategoryCategorySection;
      'home.hero-slide': HomeHeroSlide;
      'product-source.product-source': ProductSourceProductSource;
      'product.home-product-section': ProductHomeProductSection;
      'product.mhswlat-pr-frwsh': ProductMhswlatPrFrwsh;
    }
  }
}
