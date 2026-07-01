-- AddForeignKey
ALTER TABLE `products` ADD CONSTRAINT `products_id_kategori_fkey` FOREIGN KEY (`id_kategori`) REFERENCES `categorys`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
