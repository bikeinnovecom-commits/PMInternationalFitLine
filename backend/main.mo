import Array "mo:core/Array";
import Text "mo:core/Text";

actor {
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    description : Text;
    price : Nat;
    imageFilename : Text;
    isBestseller : Bool;
  };

  let products : [Product] = [
    {
      id = 1;
      name = "Classic Red Dress";
      category = "Dresses";
      description = "A timeless red dress perfect for any occasion.";
      price = 4999;
      imageFilename = "dress1.jpg";
      isBestseller = true;
    },
    {
      id = 2;
      name = "Blue Denim Jeans";
      category = "Pants";
      description = "Comfortable and stylish blue denim jeans.";
      price = 3499;
      imageFilename = "pants1.jpg";
      isBestseller = false;
    },
    {
      id = 3;
      name = "White Silk Blouse";
      category = "Tops";
      description = "Elegant white blouse made from 100% silk.";
      price = 5999;
      imageFilename = "top1.jpg";
      isBestseller = true;
    },
    {
      id = 4;
      name = "Black Leather Jacket";
      category = "Outerwear";
      description = "Premium black leather jacket with a modern fit.";
      price = 12999;
      imageFilename = "jacket1.jpg";
      isBestseller = false;
    },
    {
      id = 5;
      name = "Summer Floral Dress";
      category = "Dresses";
      description = "Lightweight floral dress for summer days.";
      price = 3999;
      imageFilename = "dress2.jpg";
      isBestseller = true;
    },
    {
      id = 6;
      name = "Gray Chino Pants";
      category = "Pants";
      description = "Versatile gray chinos suitable for work or casual wear.";
      price = 3799;
      imageFilename = "pants2.jpg";
      isBestseller = false;
    },
    {
      id = 7;
      name = "Striped Cotton Shirt";
      category = "Tops";
      description = "Classic striped shirt made from soft cotton fabric.";
      price = 2899;
      imageFilename = "top2.jpg";
      isBestseller = false;
    },
    {
      id = 8;
      name = "Wool Blend Coat";
      category = "Outerwear";
      description = "Warm and stylish wool blend coat for winter.";
      price = 14999;
      imageFilename = "coat1.jpg";
      isBestseller = true;
    },
  ];

  public query ({ caller }) func getAllProducts() : async [Product] {
    products;
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.filter(
      func(product) {
        Text.equal(product.category, category);
      }
    );
  };

  public query ({ caller }) func getBestsellers() : async [Product] {
    products.filter(
      func(product) {
        product.isBestseller;
      }
    );
  };
};
