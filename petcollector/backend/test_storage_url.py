import unittest

from services.storage import blob_name_from_url


class BlobNameTest(unittest.TestCase):
    def test_signature_slash_is_not_part_of_the_file_name(self):
        url = (
            "https://petcollectorstorage.blob.core.windows.net/pet-photos/"
            "49e4f146-7871-458b-a3ef-95100191c203.jpg"
            "?sig=abc/not-a-real-signature="
        )

        self.assertEqual(
            blob_name_from_url(url),
            "49e4f146-7871-458b-a3ef-95100191c203.jpg",
        )

    def test_plain_blob_url(self):
        url = (
            "https://petcollectorstorage.blob.core.windows.net/pet-photos/"
            "1c11e153-5957-4a9b-bc12-8a713b443c20.jpg"
        )

        self.assertEqual(
            blob_name_from_url(url),
            "1c11e153-5957-4a9b-bc12-8a713b443c20.jpg",
        )


if __name__ == "__main__":
    unittest.main()
